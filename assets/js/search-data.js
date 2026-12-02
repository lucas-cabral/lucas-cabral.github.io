
const currentUrl = window.location.href;
const siteUrl = "https://lucas-cabral.github.io";
let updatedUrl = currentUrl.replace("https://lucas-cabral.github.io", "");
if (currentUrl.length == updatedUrl.length && currentUrl.startsWith("http://127.0.0.1")) {
  const otherSiteUrl = siteUrl.replace("localhost", "127.0.0.1");
  updatedUrl = currentUrl.replace(otherSiteUrl + "", "");
}
if ("".length > 0) {
  updatedUrl = updatedUrl.replace("/", "");
}
// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-sobre",
    title: "sobre",
    section: "Menu de navegação",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "blog e arquivo de projetos",
          section: "Menu de navegação",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publicações",
          title: "publicações",
          description: "publicações por categoria em ordem cronológica reversa. gerado pelo jekyll-scholar.",
          section: "Menu de navegação",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projetos",
          title: "projetos",
          description: "Portfólio com projetos profissionais e pessoais.",
          section: "Menu de navegação",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Meu currículo.",
          section: "Menu de navegação",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "dropdown-estante-de-livros",
              title: "estante de livros",
              description: "",
              section: "Outras opções",
              handler: () => {
                window.location.href = "/books/";
              },
            },{id: "dropdown-blog",
              title: "blog",
              description: "",
              section: "Outras opções",
              handler: () => {
                window.location.href = "/blog/";
              },
            },{id: "post-no-zap-com-césar-lacerda-o-novo-disco-gal-costa-e-a-crise-mundial",
        
          title: "No zap com César Lacerda - O novo disco, Gal Costa e a...",
        
        description: "Segunda entrevista do projeto &quot;No zap com&quot;, desenvolvido durante a pandemia.",
        section: "Postagens",
        handler: () => {
          
            window.location.href = "/blog/2026/NoZapcomCesarLacerda/";
          
        },
      },{id: "post-no-zap-com-babim",
        
          title: "No zap com Babim",
        
        description: "Primeira entrevista do projeto &quot;No zap com&quot;, desenvolvido durante a pandemia.",
        section: "Postagens",
        handler: () => {
          
            window.location.href = "/blog/2026/NoZapcomBabim/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Postagens",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Postagens",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-um-anúncio-simples-em-uma-linha",
          title: 'Um anúncio simples em uma linha.',
          description: "",
          section: "Novidades",},{id: "news-um-anúncio-longo-com-detalhes",
          title: 'Um anúncio longo com detalhes',
          description: "",
          section: "Novidades",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-um-anúncio-simples-em-uma-linha-com-markdown-emoji-sparkles-smile",
          title: 'Um anúncio simples em uma linha com Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "Novidades",},{id: "projects-narração-de-audiobook-fama",
          title: 'Narração de audiobook Fama',
          description: "Narração do livro Fama, de Lauan Brito",
          section: "Projetos",handler: () => {
              window.location.href = "/projects/audiobookfama/";
            },},{id: "projects-eletrolucas",
          title: 'Eletrolucas',
          description: "EP de música eletrônica!",
          section: "Projetos",handler: () => {
              window.location.href = "/projects/eletrolucas/";
            },},{id: "projects-eu-nem-vi-tempo-passar",
          title: 'Eu nem vi tempo passar',
          description: "Single com duas músicas!",
          section: "Projetos",handler: () => {
              window.location.href = "/projects/eunemvitempopassar/";
            },},{id: "projects-localjor-no-instagram",
          title: 'LocalJor no Instagram',
          description: "Criação de identidade para a presença digital do projeto de pesquisa LocalJor",
          section: "Projetos",handler: () => {
              window.location.href = "/projects/localjor/";
            },},{id: "projects-no-zap-com",
          title: 'No zap com...',
          description: "Série de entrevistas sobre música",
          section: "Projetos",handler: () => {
              window.location.href = "/projects/nozapcom/";
            },},{id: "projects-clipe-você-me-dá-uma-vontade-de-chorar",
          title: 'Clipe - Você me dá uma vontade de chorar',
          description: "Lyric video animado.",
          section: "Projetos",handler: () => {
              window.location.href = "/projects/clipevocemeda/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Redes sociais',
        handler: () => {
          window.open("/assets/pdf/pt-br//assets/pdf/[LANG]/example_pdf.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'Enviar um email',
        section: 'Redes sociais',
        handler: () => {
          window.open("mailto:%6C%63%61%62%72%61%6C.%39%38@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Redes sociais',
        handler: () => {
          window.open("https://github.com/lucas-cabral", "_blank");
        },
      },{
        id: 'social-instagram',
        title: 'Instagram',
        section: 'Redes sociais',
        handler: () => {
          window.open("https://instagram.com/luzzca", "_blank");
        },
      },{
        id: 'social-lattes',
        title: 'Lattes',
        section: 'Redes sociais',
        handler: () => {
          window.open("http://lattes.cnpq.br/8594189800256142", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Redes sociais',
        handler: () => {
          window.open("https://orcid.org/0000-0002-7613-4035", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Redes sociais',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Redes sociais',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=W0mtTV4AAAAJ", "_blank");
        },
      },{
          id: 'lang-en-us',
          title: 'en-us',
          section: 'Idiomas',
          handler: () => {
            window.location.href = "/en-us" + updatedUrl;
          },
        },{
      id: 'light-theme',
      title: 'Muda o tema para claro',
      description: 'Muda o tema do site para claro',
      section: 'Tema',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Muda o tema para escuro',
      description: 'Muda o tema do site para escuro',
      section: 'Tema',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Usa o tema padrão do sistema',
      description: 'Muda o tema do site para o padrão do sistema',
      section: 'Tema',
      handler: () => {
        setThemeSetting("system");
      },
    },];
