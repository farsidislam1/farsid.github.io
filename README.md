# Farsid Islam | Portfolio 💼

My personal portfolio website, with my experience, projects, skills, and resume all in one place.

**See it live:** https://farsidislam1.github.io/farsid.github.io/

## The story behind it

This website was originally just an assignment for my e-commerce web design class at the University of Oklahoma. I've always wanted to make my own personal portfolio though, so I ended up going a little crazy with it.

This was my first time working with HTML and creating my own website, and I absolutely loved it.

## What I took away from it

My biggest takeaway was how much HTML and CSS I learned. It made me realize how powerful and flexible they actually are, and you can do way more with them than I thought going in.

## What's on the site

- **Home:** a quick intro and what I'm working toward
- **Skills:** the languages, tools, and platforms I use
- **Experience:** my internships, leadership, and education
- **Projects:** dashboards, AI agents, and websites, with details on what I did for each one
- **Contact:** my email, LinkedIn, GitHub, and resume

## Fun stuff to try

- Watch my name type itself out when the home page loads
- Click the sun in the top bar to switch to dark mode
- Filter my projects by Data, AI, or Web
- Check out the browser tab for a pixel version of me on my laptop

## Built with

- HTML, CSS, and JavaScript
- [Bootstrap 5](https://getbootstrap.com/) for the layout, plus [Bootstrap Icons](https://icons.getbootstrap.com/)
- JSON for the project info, so adding a project only means editing one file
- GitHub Pages for hosting

## Run it yourself

The projects load from a JSON file, so opening the pages straight from your folder won't show them. You'll need a small local server:

```bash
git clone https://github.com/farsidislam1/farsid.github.io.git
cd farsid.github.io
python3 -m http.server 8000
```

Then go to http://localhost:8000 in your browser. The Live Server extension in VS Code works too.

## How it's organized

```
├── index.html, skills.html, experience.html, projects.html, contact.html
├── css/style.css         all the styling, including dark mode
├── js/script.js          animations, project cards, filters, and buttons
├── js/theme.js           sets light or dark mode before the page loads
├── data/projects.json    the info for every project
├── images/               my photo and the tab icon
└── files/                my resume
```

## Say hi

I'm a senior at OU studying Management Information Systems and Management of Information Technology, and I graduate in May 2027. I'm looking for full-time roles in business intelligence, data analytics, and AI automation.

- Email: farsidislam123@gmail.com
- LinkedIn: [Farsid Islam](https://www.linkedin.com/in/farsid-islam-24412b280)
