# Gartin Tecnologia

Site institucional e material de produtos da Gartin Tecnologia, consultoria de infraestrutura de TI e desenvolvimento sob medida de Gustavo Martins (Osasco, SP):

- **Gartin Shelter** (`gartin-shelter/`): apresentação interativa (o que faz, como faz e por que faz) da plataforma própria de backup para Microsoft 365 e servidores de arquivos Windows na infraestrutura do cliente;
- **GLPI e código aberto**: implantação corporativa de GLPI e plugins abertos (*Asset Terms*, *GLPI Chatbot* e *Cascater*);
- **Infraestrutura e engenharia**: redes, firewalls FortiGate, Microsoft 365, Entra ID, monitoramento com Zabbix e Grafana, backup e automação.

Publicado pelo GitHub Pages em <https://gustavoms0.github.io/GartinTecnologia/> (domínio oficial planejado: `gartin.com.br`).

## Identidade visual

A identidade parte de um mapa de rede: um núcleo âmbar ligado a outros nós. O mesmo desenho está na marca, no favicon e na abertura do site.

| Uso | Cor |
|---|---|
| Fundo escuro | `#0F1C2B` (segundo tom `#16283C`) |
| Fundo claro | `#F2F4F6` (segundo tom `#E6EBF0`) |
| Texto no claro / secundário | `#1A2633` / `#4A5868` |
| Texto no escuro / secundário | `#EEF2F5` / `#B9C6D3` |
| Destaque | `#F2A93B`, usado em fundos, linhas e texto sobre o escuro. Sobre o claro, o texto em âmbar usa `#8F4E05` |

Os títulos usam Archivo e o texto usa IBM Plex Sans, as duas do Google Fonts. Todas as combinações de texto e fundo passam de 4,5:1 (WCAG AA).

## Estrutura

```
├── index.html                  Página institucional da Gartin Tecnologia
├── style.css                   Estilos da página institucional
├── main.js                     Menu móvel, destaque do menu, voltar ao topo, copiar e-mail e acordeão
├── gartin-shelter/
│   ├── index.html              Apresentação interativa em slides do Gartin Shelter (pronta para tela cheia e impressão PDF)
│   ├── apresentacao.css        Layout de slides, diagramas e regras @media print (paisagem)
│   └── apresentacao.js         Navegação por teclado, toque, tela cheia, modo leitura e PDF
├── assets/
│   ├── favicon.svg             Marca Gartin Tecnologia
│   ├── og-image.png            Imagem de compartilhamento (1200 x 630)
│   └── js/lucide.min.js        Ícones Lucide v0.577.0, servidos localmente
├── robots.txt
└── sitemap.xml
```

Não há etapa de build: o site e a apresentação usam HTML, CSS e JavaScript puros. Para ver localmente, abra `index.html` ou `gartin-shelter/index.html` no navegador, ou rode `python -m http.server` na pasta raiz.

## Licença

Veja [LICENSE](LICENSE).
