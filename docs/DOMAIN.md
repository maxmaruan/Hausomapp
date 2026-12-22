# Connecting a domain

The workflow switches to the domain by itself when a `CNAME` file exists in the repository root (one line, the host, for example `www.example.com`). Without that file the site stays on `github.io`.

1. Put the host name in a file `CNAME` in the repository root and merge it to `main`. The workflow then writes canonical, Open Graph and sitemap addresses for that host and builds the app with base `/app/`.
2. In GitHub: repository Settings, Pages, Custom domain: enter the same host and save. When Pages is published from a workflow, GitHub ignores the `CNAME` file; the domain is taken from this setting.
3. At the domain registrar, add DNS records:
   - Subdomain (`www.example.com`): a `CNAME` record pointing to `maxmaruan.github.io`.
   - Apex domain (`example.com`): four `A` records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; optionally four `AAAA` records `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
   - Source: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site (check it again before changing DNS; addresses can change).
4. Wait for DNS (minutes to a day), then in Settings, Pages, tick "Enforce HTTPS" once it becomes available.
5. Check: the landing, `/privacy/`, `/app/`, a wrong address (404 page), and the old `github.io` address (GitHub redirects it to the domain).
