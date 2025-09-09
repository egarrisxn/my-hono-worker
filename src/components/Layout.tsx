import { html } from "hono/html";

export const Layout = (props: { title: string; children?: any }) => html`
  <!DOCTYPE html>
  <html>
    <head>
      <title>${props.title}</title>
      <style>
        body {
          font-family: sans-serif;
          background: #f4f4f4;
          color: #333;
        }
        .container {
          max-width: 800px;
          margin: 2rem auto;
          padding: 1rem;
          background: white;
          border-radius: 8px;
        }
        header {
          border-bottom: 1px solid #ccc;
          padding-bottom: 1rem;
        }
        footer {
          margin-top: 2rem;
          text-align: center;
          font-size: 0.8rem;
          color: #777;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <header>
          <h1>${props.title}</h1>
        </header>
        <main>${props.children}</main>
        <footer>
          <p>Powered by Hono</p>
        </footer>
      </div>
    </body>
  </html>
`;
