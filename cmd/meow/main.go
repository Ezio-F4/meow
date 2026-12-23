package main

import (
	"bytes"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
)

type Token struct {
	Kind, Text string
	Line       int
}

type Expr interface{ C() string }
type Literal struct{ Code string }
func (e Literal) C() string { return e.Code }
type Unary struct { Op string; X Expr }
func (e Unary) C() string { return fmt.Sprintf("%s(%s)", e.Op, e.X.C()) }
type Binary struct { Op string; A, B Expr }
func (e Binary) C() string {
	return fmt.Sprintf("_meow_%s(%s, %s)", map[string]string{"+":"add","-":"sub","*":"mul","/":"div","%":"mod","==":"eq","!=":"ne","<":"lt","<=":"le",">":"gt",">=":"ge","and":"and","or":"or"}[e.Op], e.A.C(), e.B.C())
}
type Variable struct{ Name string }
func (e Variable) C() string { return e.Name }
type Call struct { Name string; Args []Expr }
func (e Call) C() string {
	args := []string{}
	for _, a := range e.Args { args = append(args, a.C()) }
	if e.Name == "len" { return fmt.Sprintf("_meow_len(%s)", args[0]) }
	if e.Name == "range" { return "_meow_range(" + strings.Join(args, ",") + ")" }
	if e.Name == "push" { return fmt.Sprintf("_meow_push(%s)", strings.Join(args, ", ")) }
	return fmt.Sprintf("_meow_fn_%s(%s)", sanitize(e.Name), strings.Join(args, ", "))
}

type Stmt interface{}
type LetStmt struct { Name string; Expr Expr }
type AssignStmt struct { Name string; Expr Expr }
type PrintStmt struct{ Args []Expr }
type ExprStmt struct{ Expr Expr }
type ReturnStmt struct{ Expr Expr }
type IfStmt struct { Cond Expr; Body, Else []Stmt }
type WhileStmt struct { Cond Expr; Body []Stmt }
type ForStmt struct { Name string; Iterable Expr; Body []Stmt }
type Func struct { Name string; Params []string; Body []Stmt }

func sanitize(s string) string {
	var b strings.Builder
	for _, r := range s {
		if r == '_' || r >= 'a' && r <= 'z' || r >= 'A' && r <= 'Z' || r >= '0' && r <= '9' { b.WriteRune(r) } else { b.WriteByte('_') }
	}
	return b.String()
}

func lex(src string) []Token {
	var out []Token
	for li, raw := range strings.Split(src, "\n") {
		raw = strings.TrimSuffix(raw, "\r")
		for len(raw) > 0 && (raw[0] == ' ' || raw[0] == '\t') { raw = raw[1:] }
		if raw == "" || strings.HasPrefix(raw, "#") { continue }
		i, n := 0, len(raw)
		for i < n {
			if raw[i] == ' ' || raw[i] == '\t' { i++; continue }
			if raw[i] == '"' {
				i++; start := i
				for i < n && raw[i] != '"' { i++ }
				text := raw[start:i]
				if i < n { i++ }
				out = append(out, Token{"STRING", text, li+1})
				continue
			}
			if raw[i] >= '0' && raw[i] <= '9' {
				start := i
				for i < n && (raw[i] >= '0' && raw[i] <= '9' || raw[i] == '.') { i++ }
				out = append(out, Token{"NUMBER", raw[start:i], li+1})
				continue
			}
			if raw[i] >= 'a' && raw[i] <= 'z' || raw[i] >= 'A' && raw[i] <= 'Z' || raw[i] == '_' {
				start := i
				for i < n && (raw[i] >= 'a' && raw[i] <= 'z' || raw[i] >= 'A' && raw[i] <= 'Z' || raw[i] >= '0' && raw[i] <= '9' || raw[i] == '_') { i++ }
				out = append(out, Token{"IDENT", raw[start:i], li+1})
				continue
			}
			if i+1 < n {
				pair := raw[i:i+2]
				if pair == "==" || pair == "!=" || pair == "<=" || pair == ">=" { out = append(out, Token{"SYMBOL", pair, li+1}); i += 2; continue }
			}
			out = append(out, Token{"SYMBOL", string(raw[i]), li+1})
			i++
		}
		out = append(out, Token{"NEWLINE", "", li+1})
	}
	return out
}

func normalizeIndent(src string) string {
	lines := strings.Split(strings.ReplaceAll(src, "\t", "  "), "\n")
	stack := []int{0}
	out := []string{}
	for _, raw := range lines {
		if strings.TrimSpace(raw) == "" { continue }
		indent := 0
		for indent < len(raw) && raw[indent] == ' ' { indent++ }
		line := strings.TrimSpace(raw)
		if strings.HasPrefix(line, "#") { continue }
		for indent < stack[len(stack)-1] {
			stack = stack[:len(stack)-1]
			out = append(out, "}")
		}
		if indent > stack[len(stack)-1] {
			stack = append(stack, indent)
		}
		if strings.HasSuffix(line, ":") {
			line += " {"
		}
		out = append(out, line)
	}
	for len(stack) > 1 {
		stack = stack[:len(stack)-1]
		out = append(out, "}")
	}
	return strings.Join(out, "\n")
}

type Parser struct { t []Token; p, end int }
func newParser(src string) *Parser {
	t := lex(normalizeIndent(src))
	return &Parser{t:t, end:len(t)}
}
func (p *Parser) peek() Token { if p.p >= p.end { return Token{}}; return p.t[p.p] }
func (p *Parser) consume(kind, text string) (Token, bool) {
	t := p.peek()
	if kind != "" && t.Kind != kind { return Token{}, false }
	if text != "" && t.Text != text { return Token{}, false }
	p.p++
	return t, true
}
func (p *Parser) skipNL() { for p.peek().Kind == "NEWLINE" { p.p++ } }

func (p *Parser) parseProgram() []Stmt {
	var out []Stmt
	p.skipNL()
	for p.p < p.end {
		p.skipNL()
		if p.p >= p.end { break }
		out = append(out, p.parseStmt())
	}
	return out
}
func (p *Parser) parseStmt() Stmt {
	p.skipNL()
	t := p.peek()
	if t.Kind == "IDENT" {
		switch t.Text {
		case "let":
			p.p++
			name := p.peek().Text; p.p++
			p.consume("SYMBOL", "=")
			ex := p.parseExpr()
			p.skipCurrentNL()
			return LetStmt{name, ex}
		case "fn":
			p.p++
			name := p.peek().Text; p.p++
			p.consume("SYMBOL","(")
			params := []string{}
			if p.peek().Kind != "SYMBOL" || p.peek().Text != ")" {
				for {
					params = append(params, p.peek().Text); p.p++
					if p.peek().Text != "," { break }; p.p++
				}
			}
			p.consume("SYMBOL",")"); p.consume("SYMBOL",":"); p.skipCurrentNL()
			body := p.parseBlock()
			return Func{name,params,body}
		case "print":
			p.p++; p.consume("SYMBOL","(")
			args := p.parseArgs()
			p.consume("SYMBOL",")"); p.skipCurrentNL()
			return PrintStmt{args}
		case "return":
			p.p++
			ex := p.parseExpr(); p.skipCurrentNL()
			return ReturnStmt{ex}
		case "if":
			p.p++; cond := p.parseExpr(); p.consume("SYMBOL",":"); p.skipCurrentNL()
			body := p.parseBlock()
			var els []Stmt
			p.skipNL()
			if p.peek().Text == "else" {
				p.p++; p.consume("SYMBOL",":"); p.skipCurrentNL(); els = p.parseBlock()
			}
			return IfStmt{cond,body,els}
		case "while":
			p.p++; cond := p.parseExpr(); p.consume("SYMBOL",":"); p.skipCurrentNL()
			return WhileStmt{cond,p.parseBlock()}
		case "for":
			p.p++; name := p.peek().Text; p.p++; p.consume("IDENT","in")
			iter := p.parseExpr(); p.consume("SYMBOL",":"); p.skipCurrentNL()
			return ForStmt{name,iter,p.parseBlock()}
		}
		if p.peekAfter(1).Text == "=" {
			name := p.peek().Text; p.p += 2
			ex := p.parseExpr(); p.skipCurrentNL()
			return AssignStmt{name,ex}
		}
	}
	ex := p.parseExpr(); p.skipCurrentNL()
	return ExprStmt{ex}
}
func (p *Parser) peekAfter(n int) Token { if p.p+n >= p.end { return Token{} }; return p.t[p.p+n] }
func (p *Parser) skipCurrentNL() { if p.peek().Kind == "NEWLINE" { p.p++ } }
func (p *Parser) parseBlock() []Stmt {
	var out []Stmt
	p.skipNL()
	p.consume("SYMBOL","{")
	p.skipNL()
	for p.p < p.end && p.peek().Text != "}" {
		out = append(out,p.parseStmt())
		p.skipNL()
	}
	p.consume("SYMBOL","}")
	return out
}

func (p *Parser) parseArgs() []Expr {
	var args []Expr
	if p.peek().Text == ")" { return args }
	for {
		args = append(args,p.parseExpr())
		if p.peek().Text != "," { break }; p.p++
	}
	return args
}
var prec = map[string]int{"+":10,"-":10,"*":20,"/":20,"%":20,"<":5,"<=":5,">":5,">=":5,"==":4,"!=":4,"and":2,"or":1}
func (p *Parser) parseExpr() Expr { return p.parsePrec(0) }
func (p *Parser) parsePrec(min int) Expr {
	var left Expr
	t := p.peek(); p.p++
	switch t.Kind {
	case "NUMBER":
		if strings.Contains(t.Text, ".") { left = Literal{fmt.Sprintf("_meow_float(%s)",t.Text)} } else { left = Literal{fmt.Sprintf("_meow_int(%s)",t.Text)} }
	case "STRING":
		s := strings.ReplaceAll(t.Text, "\\", "\\\\")
		s = strings.ReplaceAll(s, "\"", "\\\"")
		left = Literal{fmt.Sprintf("_meow_string(\"%s\")",s)}
	case "IDENT":
		if t.Text == "true" { left = Literal{"_meow_bool(1)"} } else if t.Text == "false" { left = Literal{"_meow_bool(0)"} } else if p.peek().Text == "(" {
			p.p++
			args := p.parseArgs(); p.consume("SYMBOL",")")
			left = Call{t.Text,args}
		} else { left = Variable{t.Text} }
	case "SYMBOL":
		if t.Text == "-" { left = Unary{"_meow_neg",p.parsePrec(30)} } else if t.Text == "(" { left=p.parseExpr(); p.consume("SYMBOL",")") }
	default:
		left = Literal{"_meow_nil()"}
	}
	for (p.peek().Kind == "SYMBOL" || p.peek().Text == "and" || p.peek().Text == "or") && prec[p.peek().Text] > min {
		op := p.peek().Text; p.p++
		right := p.parsePrec(prec[op])
		left = Binary{op,left,right}
	}
	return left
}

const runtimeC = `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>

typedef enum { MEOW_NIL, MEOW_INT, MEOW_FLOAT, MEOW_BOOL, MEOW_STRING } MeowType;
typedef struct {
	MeowType type;
	union { int64_t i; double f; int b; char *s; } v;
} Value;

static Value _meow_nil(void) { Value r={MEOW_NIL,{0}}; return r; }
static Value _meow_int(int64_t x) { Value r={MEOW_INT,{0}}; r.v.i=x; return r; }
static Value _meow_float(double x) { Value r={MEOW_FLOAT,{0}}; r.v.f=x; return r; }
static Value _meow_bool(int x) { Value r={MEOW_BOOL,{0}}; r.v.b=x; return r; }
static Value _meow_string(const char *x) { Value r={MEOW_STRING,{0}}; r.v.s=malloc(strlen(x)+1); strcpy(r.v.s,x); return r; }
static double _meow_number(Value v) { return v.type == MEOW_FLOAT ? v.v.f : (double)v.v.i; }

static Value _meow_add(Value a, Value b) {
	if (a.type == MEOW_STRING || b.type == MEOW_STRING) {
		char buf1[64], buf2[64];
		char *s1 = a.type == MEOW_STRING ? a.v.s : (a.type == MEOW_INT ? (sprintf(buf1,"%lld",(long long)a.v.i),buf1) : (a.type == MEOW_FLOAT ? (sprintf(buf1,"%g",a.v.f),buf1) : (char*)""));
		char *s2 = b.type == MEOW_STRING ? b.v.s : (b.type == MEOW_INT ? (sprintf(buf2,"%lld",(long long)b.v.i),buf2) : (b.type == MEOW_FLOAT ? (sprintf(buf2,"%g",b.v.f),buf2) : (char*)""));
		size_t n=strlen(s1)+strlen(s2)+1; char *r=malloc(n); snprintf(r,n,"%s%s",s1,s2); return _meow_string(r);
	}
	if (a.type == MEOW_FLOAT || b.type == MEOW_FLOAT) return _meow_float(_meow_number(a)+_meow_number(b));
	return _meow_int(a.v.i+b.v.i);
}
static Value _meow_sub(Value a, Value b) { return (a.type==MEOW_FLOAT||b.type==MEOW_FLOAT)?_meow_float(_meow_number(a)-_meow_number(b)):_meow_int(a.v.i-b.v.i); }
static Value _meow_mul(Value a, Value b) { return (a.type==MEOW_FLOAT||b.type==MEOW_FLOAT)?_meow_float(_meow_number(a)*_meow_number(b)):_meow_int(a.v.i*b.v.i); }
static Value _meow_div(Value a, Value b) { return (a.type==MEOW_FLOAT||b.type==MEOW_FLOAT)?_meow_float(_meow_number(a)/_meow_number(b)):_meow_int(a.v.i/b.v.i); }
static Value _meow_mod(Value a, Value b) { return _meow_int(a.v.i%b.v.i); }
static Value _meow_neg(Value a) { return a.type==MEOW_FLOAT?_meow_float(-a.v.f):_meow_int(-a.v.i); }
static Value _meow_eq(Value a, Value b) { if(a.type==MEOW_STRING&&b.type==MEOW_STRING)return _meow_bool(strcmp(a.v.s,b.v.s)==0); return _meow_bool(_meow_number(a)==_meow_number(b)); }
static Value _meow_ne(Value a, Value b) { Value e=_meow_eq(a,b); return _meow_bool(!e.v.b); }
static Value _meow_lt(Value a, Value b) { if(a.type==MEOW_STRING&&b.type==MEOW_STRING)return _meow_bool(strcmp(a.v.s,b.v.s)<0); return _meow_bool(_meow_number(a)<_meow_number(b)); }
static Value _meow_le(Value a, Value b) { if(a.type==MEOW_STRING&&b.type==MEOW_STRING)return _meow_bool(strcmp(a.v.s,b.v.s)<=0); return _meow_bool(_meow_number(a)<=_meow_number(b)); }
static Value _meow_gt(Value a, Value b) { if(a.type==MEOW_STRING&&b.type==MEOW_STRING)return _meow_bool(strcmp(a.v.s,b.v.s)>0); return _meow_bool(_meow_number(a)>_meow_number(b)); }
static Value _meow_ge(Value a, Value b) { if(a.type==MEOW_STRING&&b.type==MEOW_STRING)return _meow_bool(strcmp(a.v.s,b.v.s)>=0); return _meow_bool(_meow_number(a)>=_meow_number(b)); }
static int _meow_truth(Value v) { if(v.type==MEOW_BOOL)return v.v.b; if(v.type==MEOW_INT)return v.v.i!=0; if(v.type==MEOW_FLOAT)return v.v.f!=0; if(v.type==MEOW_STRING)return v.v.s[0]!=0; return 0; }
static Value _meow_and(Value a, Value b) { return _meow_bool(_meow_truth(a) && _meow_truth(b)); }
static Value _meow_or(Value a, Value b) { return _meow_bool(_meow_truth(a) || _meow_truth(b)); }
static void _meow_print(Value v) {
	if(v.type==MEOW_STRING) printf("%s",v.v.s);
	else if(v.type==MEOW_INT) printf("%lld",(long long)v.v.i);
	else if(v.type==MEOW_FLOAT) printf("%g",v.v.f);
	else if(v.type==MEOW_BOOL) printf(v.v.b?"true":"false");
	else printf("nil");
}
static void _meow_println(Value v) { _meow_print(v); printf("\n"); }
static int64_t _meow_range_count(Value start, Value end) {
	int64_t s=start.type==MEOW_INT?start.v.i:0, e=end.type==MEOW_INT?end.v.i:start.v.i;
	return s<e?e-s:0;
}

`

func emitExpr(e Expr) string {
	if e == nil { return "_meow_nil()" }
	return e.C()
}
func emitBlock(stmts []Stmt, indent string) string {
	var b bytes.Buffer
	for _, s := range stmts {
		switch v := s.(type) {
		case LetStmt:
			fmt.Fprintf(&b,"%sValue %s = %s;\n",indent,sanitize(v.Name),emitExpr(v.Expr))
		case AssignStmt:
			fmt.Fprintf(&b,"%s%s = %s;\n",indent,sanitize(v.Name),emitExpr(v.Expr))
		case PrintStmt:
			for i,a := range v.Args {
				if i>0 { fmt.Fprintf(&b,"%sprintf(\" \");\n",indent) }
				fmt.Fprintf(&b,"%s_meow_print(%s);\n",indent,emitExpr(a))
			}
			fmt.Fprintf(&b,"%sputs(\"\");\n",indent)
		case ExprStmt:
			fmt.Fprintf(&b,"%s(void)%s;\n",indent,emitExpr(v.Expr))
		case ReturnStmt:
			fmt.Fprintf(&b,"%sreturn %s;\n",indent,emitExpr(v.Expr))
		case IfStmt:
			fmt.Fprintf(&b,"%sif (_meow_truth(%s)) {\n",indent,emitExpr(v.Cond))
			b.WriteString(emitBlock(v.Body,indent+"  "))
			fmt.Fprintf(&b,"%s}",indent)
			if len(v.Else)>0 { fmt.Fprintf(&b," else {\n"); b.WriteString(emitBlock(v.Else,indent+"  ")); fmt.Fprintf(&b,"%s}",indent) }
			b.WriteString("\n")
		case WhileStmt:
			fmt.Fprintf(&b,"%swhile (_meow_truth(%s)) {\n",indent,emitExpr(v.Cond))
			b.WriteString(emitBlock(v.Body,indent+"  "))
			fmt.Fprintf(&b,"%s}\n",indent)
		case ForStmt:
			if c,ok:=v.Iterable.(Call); ok && c.Name=="range" {
				args:=c.Args
				if len(args)==1 {
					fmt.Fprintf(&b,"%sfor (int64_t _i = 0; _i < %s.v.i; _i++) {\n",indent,args[0].C())
					fmt.Fprintf(&b,"%s  Value %s = _meow_int(_i);\n",indent,sanitize(v.Name))
					b.WriteString(emitBlock(v.Body,indent+"  "))
					fmt.Fprintf(&b,"%s}\n",indent)
				} else if len(args)>=2 {
					fmt.Fprintf(&b,"%sfor (int64_t _i = %s.v.i; _i < %s.v.i; _i++) {\n",indent,args[0].C(),args[1].C())
					fmt.Fprintf(&b,"%s  Value %s = _meow_int(_i);\n",indent,sanitize(v.Name))
					b.WriteString(emitBlock(v.Body,indent+"  "))
					fmt.Fprintf(&b,"%s}\n",indent)
				}
			}
		}
	}
	return b.String()
}

func emitC(p []Stmt) string {
	var b bytes.Buffer
	b.WriteString(runtimeC)
	var funcs []Func
	var top []Stmt
	for _,s:=range p { if f,ok:=s.(Func); ok { funcs=append(funcs,f) } else { top=append(top,s) } }
	for _,f:=range funcs {
		params:=[]string{}
		for _,p:=range f.Params { params=append(params,"Value "+sanitize(p)) }
		fmt.Fprintf(&b,"static Value _meow_fn_%s(%s);\n",sanitize(f.Name),strings.Join(params,", "))
	}
	for _,f:=range funcs {
		params:=[]string{}
		for _,p:=range f.Params { params=append(params,"Value "+sanitize(p)) }
		fmt.Fprintf(&b,"static Value _meow_fn_%s(%s) {\n",sanitize(f.Name),strings.Join(params,", "))
		b.WriteString(emitBlock(f.Body,"  "))
		b.WriteString("  return _meow_nil();\n}\n")
	}
	b.WriteString("int main(void) {\n")
	b.WriteString(emitBlock(top,"  "))
	b.WriteString("  return 0;\n}\n")
	return b.String()
}

func compileAndRun(src string) error {
	parser:=newParser(src)
	program:=parser.parseProgram()
	c:=emitC(program)
	dir,err:=os.MkdirTemp("", "meow-*"); if err!=nil{return err}; defer os.RemoveAll(dir)
	cfile:=filepath.Join(dir,"main.c"); exe:=filepath.Join(dir,"main")
	if err:=os.WriteFile(cfile,[]byte(c),0644);err!=nil{return err}
	cmd:=exec.Command("cc","-O3","-std=c11",cfile,"-o",exe)
	if out,err:=cmd.CombinedOutput();err!=nil{return fmt.Errorf("C compiler error: %s\n%s",err,string(out))}
	run:=exec.Command(exe); run.Stdout=os.Stdout; run.Stderr=os.Stderr
	return run.Run()
}

func main() {
	if len(os.Args)<2 { fmt.Fprintln(os.Stderr,"Usage: meow run <file.meow> | meow build <file.meow>"); os.Exit(1)}
	action:=os.Args[1]
	if action=="run" && len(os.Args)==2 { fmt.Fprintln(os.Stderr,"Usage: meow run <file.meow>"); os.Exit(1)}
	if action=="build" && len(os.Args)==2 { fmt.Fprintln(os.Stderr,"Usage: meow build <file.meow>"); os.Exit(1)}
	path:=os.Args[len(os.Args)-1]
	src,err:=os.ReadFile(path); if err!=nil{fmt.Fprintln(os.Stderr,"Error:",err);os.Exit(1)}
	if action=="run" { if err:=compileAndRun(string(src));err!=nil{fmt.Fprintln(os.Stderr,"Error:",err);os.Exit(1)}; return }
	if action=="build" {
		parser:=newParser(string(src)); c:=emitC(parser.parseProgram())
		out:=strings.TrimSuffix(path,filepath.Ext(path))
		dir:=filepath.Dir(out); if dir==""{dir="."}
		cfile:=filepath.Join(dir,filepath.Base(out)+".c")
		exe:=filepath.Join(dir,filepath.Base(out))
		if err:=os.WriteFile(cfile,[]byte(c),0644);err!=nil{fmt.Fprintln(os.Stderr,err);os.Exit(1)}
		cmd:=exec.Command("cc","-O3","-std=c11",cfile,"-o",exe)
		if out,err:=cmd.CombinedOutput();err!=nil{fmt.Fprintln(os.Stderr,string(out));os.Exit(1)}
		fmt.Printf("Built %s\n",exe)
		return
	}
	fmt.Fprintln(os.Stderr,"Unknown command:",action);os.Exit(1)
}
