BLUEFLEET INSTITUTE WEBSITE (HTML, CSS, JavaScript)

PREVIEW
Unzip and open index.html in a browser.

PUT IT ONLINE (cPanel)
1. Take a full backup of the current site, INCLUDING the database.
2. Move the old WordPress files out of public_html.
3. Upload everything in this zip into public_html. Turn on "Show hidden
   files" so that .htaccess is included. It holds the redirects.
4. Open the site and test a few pages and the enquiry form.
5. In Google Search Console, submit https://bluefleetinstitute.com/sitemap.xml

RECEIVE ENQUIRIES DIRECTLY
The forms open the visitor's email app until you set an address. Create a
form at a service such as Formspree, then paste its address into
FORM_ENDPOINT at the top of assets/js/main.js.

EDIT A PAGE
Each page is one file, for example courses/advanced-fire-fighting-aff/index.html
When you add a page, also add it to sitemap.xml and courses/index.html.
Colours are at the top of assets/css/style.css.
