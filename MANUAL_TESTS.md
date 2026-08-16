# Checklist de testes manuais

Rode com o backend real no ar (`http://localhost:5235`) e o frontend em
`npm run dev` (`http://localhost:5173`).

## Tela de Colaboradores (`/colaboradores`)

- [ ] Ao abrir a página, todos os colaboradores cadastrados no backend aparecem na lista
- [ ] A quantidade no badge do topo (`X colaboradores`) bate com o total real
- [ ] A lista está ordenada do colaborador com mais workshops para o com menos
- [ ] O gráfico de barras mostra uma barra por colaborador, com o valor correto de `totalWorkshopsParticipados`
- [ ] Se a API estiver fora do ar, aparece a tela de erro com o botão "Tentar novamente" — e ele realmente refaz a chamada
- [ ] Se não houver nenhum colaborador cadastrado, aparece a tela de "Nenhum colaborador cadastrado"

## Tela de Workshops (`/workshops`)

- [ ] Todos os workshops cadastrados aparecem como cards, com nome, data e descrição
- [ ] A quantidade no badge do topo (`X workshops`) bate com o total real
- [ ] O gráfico de pizza mostra a fatia correta de colaboradores presentes por workshop
- [ ] Clicar em um card leva para `/workshops/:id` com os dados corretos
- [ ] Navegar até um card com Tab + Enter também abre o detalhe (teclado)
- [ ] Se não houver nenhum workshop cadastrado, aparece a tela de "Nenhum workshop cadastrado"

## Detalhe do Workshop (`/workshops/:id`)

- [ ] Nome, data, hora e descrição do workshop conferem com o cadastrado no backend
- [ ] A lista de colaboradores presentes mostra todos os nomes corretos (confira contra a ata real)
- [ ] Um workshop sem nenhum presente mostra o estado "Nenhum colaborador presente registrado"
- [ ] O link "Voltar para workshops" retorna para a listagem

## Gerenciar presença (modal)

- [ ] O botão "Gerenciar presença" abre o modal com todos os colaboradores cadastrados
- [ ] Buscar por nome no campo de busca filtra a lista corretamente
- [ ] Clicar em "Adicionar" num colaborador ausente chama a API (`POST .../colaboradores`) e ele passa a aparecer na lista de presentes ao fechar o modal
- [ ] Clicar em "Remover" num colaborador presente chama a API (`DELETE .../colaboradores/{id}`) e ele some da lista de presentes ao fechar o modal
- [ ] O contador "X presentes" no topo do card atualiza corretamente após adicionar/remover
- [ ] Se a API falhar ao adicionar/remover, aparece uma mensagem de erro dentro do modal (sem fechar o modal)
- [ ] O modal fecha ao pressionar Esc, ao clicar fora dele, ou no botão "✕"

## Responsividade

- [ ] Redimensionar a janela para largura de celular (~375px): navbar, listas e
      gráficos continuam legíveis e sem overflow horizontal
- [ ] Cards de workshop reorganizam em coluna única em telas estreitas

## Integração ponta a ponta

- [ ] Cadastrar um novo colaborador via Postman/Swagger e confirmar que ele aparece
      na tela de Colaboradores após recarregar
- [ ] Cadastrar um novo workshop via Postman/Swagger e confirmar que ele aparece na
      tela de Workshops após recarregar
- [ ] Marcar presença de um colaborador em um workshop via backend e confirmar que
      o gráfico de pizza e a lista de presentes do detalhe refletem a mudança
