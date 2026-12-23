# Meow

Meow is a small compiled programming language with familiar Python-style syntax. The compiler front end generates C and uses `cc -O3` to produce a native executable.

## Build

```bash
go build -o meow ./cmd/meow
```

## Run

```bash
./meow run examples/hello.meow
```

## Build a native executable

```bash
./meow build examples/hello.meow
./examples/hello
```

## Syntax

```meow
let name = "Ada"

fn add(a, b):
  return a + b

if name == "Ada":
  print("Hello,", name)

for i in range(5):
  print(i)
```

## Website

```bash
node web/server.js
```

Open `http://localhost:4173`.

## Publish the website on GitHub Pages

The site in `web/` is static, so its learning lessons and browser coding lab run without a server.

1. Create a GitHub repository and push this project to its `main` branch.
2. In the repository, open **Settings → Pages** and set the publishing source to **GitHub Actions**.
3. Push a change under `web/` (or manually run **Publish Meow website** under **Actions**). The workflow publishes the site at `https://<owner>.github.io/<repository>/`.

The workflow deploys only the `web/` directory. Project Pages paths are relative, so CSS and JavaScript also load under the repository URL.
