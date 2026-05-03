# Backup das configurações do Cursor

Este repositório existe para versionar e fazer backup de todas as configurações importantes do Cursor (IDE baseado em VS Code), de forma simples e git-friendly.

## O que é salvo

Dentro deste repositório fica, principalmente, a pasta `User` do Cursor, que contém:

- `settings.json` – configurações do editor (tema, fonte, zoom, comportamento do editor, etc.)
- `keybindings.json` – atalhos de teclado personalizados
- Arquivos de snippets (`*.code-snippets`)
- Outras configurações específicas de extensões e do próprio Cursor

Esses arquivos são o “coração” da sua customização. Extensões podem ser reinstaladas pela UI do Cursor.

## Onde o Cursor guarda as configs (macOS)

No macOS, as configurações do Cursor ficam em:

`~/Library/Application Support/Cursor/User/`

É dessa pasta que você copia os arquivos para este repositório, e é para ela que você restaura quando precisar.

## Como criar o backup (primeira vez)

1. Feche o Cursor.
2. Crie uma pasta para o repositório (por exemplo, dentro de `~/dev`):

   ```bash
   mkdir -p ~/dev/cursor-config
   ```

3. Copie a pasta `User` do Cursor para dentro do repositório:

   ```bash
   cp -R "~/Library/Application Support/Cursor/User" ~/dev/cursor-config/
   ```

4. Entre na pasta do repositório, inicialize o Git e faça o primeiro commit:

   ```bash
   cd ~/dev/cursor-config
   git init
   git add .
   git commit -m "Backup inicial das configs do Cursor"
   ```

5. Crie um repositório remoto (por exemplo, privado) no GitHub e conecte:

   ```bash
   git remote add origin git@github.com:seu-usuario/cursor-config.git
   git push -u origin main
   ```

## Como atualizar o backup (novas configs)

Sempre que você fizer mudanças relevantes nas configs do Cursor (novo tema, fonte, atalhos, etc.):

1. Feche o Cursor.
2. Atualize a pasta do repositório com as configs atuais:

   ```bash
   rm -rf ~/dev/cursor-config/User
   cp -R "~/Library/Application Support/Cursor/User" ~/dev/cursor-config/
   ```

3. Faça commit das mudanças:

   ```bash
   cd ~/dev/cursor-config
   git add .
   git commit -m "Atualiza configs do Cursor"
   git push
   ```

## Como restaurar em outra máquina (ou depois de formatar)

1. Instale o Cursor na nova máquina.
2. Feche o Cursor completamente.
3. Clone o repositório de configs:

   ```bash
   git clone git@github.com:seu-usuario/cursor-config.git ~/dev/cursor-config
   ```

4. Copie a pasta `User` do repositório para o local de configuração do Cursor:

   ```bash
   cp -R ~/dev/cursor-config/User "~/Library/Application Support/Cursor/"
   ```

5. Abra o Cursor novamente. Suas configurações (tema, fonte, atalhos, snippets, etc.) já devem estar aplicadas.

## Usando com dotfiles (opcional)

Se você já tem um repositório de dotfiles, pode:

- Mover ou referenciar esta pasta `User` dentro dos seus dotfiles, ou
- Criar um symlink da pasta `User` do Cursor para dentro do seu repo de dotfiles, por exemplo:

```bash
ln -s "~/Library/Application Support/Cursor/User" ~/dev/dotfiles/cursor
```

Assim, você edita e versiona tudo num único lugar, junto com o resto do seu setup (terminal, shell, outros editores, etc.).

Caso recebe a mensagem de erro “No such file or directory” ao tentar copiar e colar as configurações para dentro da pasta você pode utilizar a variável $HOME como no exemplo abaixo:

cp -R "$HOME/Library/Application Support/Cursor/User" ~/dev/cursor-config/