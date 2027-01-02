//! يقرا content/*.txt ويطلع content.js وverses.html وsitemap.xml وrobots.txt
use std::{fs, process::exit};

const SITE: &str = "https://jvarymina.github.io/Jesus_Love/";

fn rows(path: &str, fields: usize) -> Result<Vec<Vec<String>>, String> {
    let text = fs::read_to_string(path).map_err(|e| format!("{path}: {e}"))?;
    let mut out = Vec::new();
    for (n, line) in text.lines().enumerate() {
        let line = line.trim();
        if line.is_empty() || line.starts_with('#') {
            continue;
        }
        let parts: Vec<String> = line.split('|').map(|p| p.trim().to_string()).collect();
        if parts.len() != fields || parts.iter().any(|p| p.is_empty()) {
            return Err(format!("{path} سطر {}: محتاج {fields} خانات بينهم |", n + 1));
        }
        out.push(parts);
    }
    if out.is_empty() {
        return Err(format!("{path}: الملف فاضي"));
    }
    Ok(out)
}

fn json(s: &str) -> String {
    let mut out = String::from("\"");
    for c in s.chars() {
        match c {
            '"' => out.push_str("\\\""),
            '\\' => out.push_str("\\\\"),
            '<' => out.push_str("\\u003c"),
            c if (c as u32) < 32 => out.push(' '),
            c => out.push(c),
        }
    }
    out.push('"');
    out
}

fn html(s: &str) -> String {
    s.replace('&', "&amp;").replace('<', "&lt;").replace('>', "&gt;")
}

fn run() -> Result<(), String> {
    let daily = rows("content/daily.txt", 4)?;
    let quiz = rows("content/quiz.txt", 4)?;
    let notes = rows("content/notes.txt", 1)?;

    let d: Vec<String> = daily
        .iter()
        .map(|r| {
            let v = format!("{} ({})", r[0], r[1]);
            format!("{{v:{},m:{},q:{}}}", json(&v), json(&r[2]), json(&r[3]))
        })
        .collect();
    let q: Vec<String> = quiz
        .iter()
        .map(|r| format!("{{q:{},o:[{},{},{}]}}", json(&r[0]), json(&r[1]), json(&r[2]), json(&r[3])))
        .collect();
    let n: Vec<String> = notes.iter().map(|r| json(&r[0])).collect();
    let js = format!(
        "// ملف متولّد من content/ — متعدلوش بإيدك\nwindow.CONTENT={{daily:[\n{}],\nquiz:[\n{}],\nnotes:[\n{}]}};\n",
        d.join(",\n"),
        q.join(",\n"),
        n.join(",\n")
    );

    let items: String = daily
        .iter()
        .map(|r| format!("<article><h2>{}</h2><p>{}</p><p>{}</p></article>\n", html(&r[0]), html(&r[1]), html(&r[2])))
        .collect();
    let page = format!(
        "<!doctype html><html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>آيات وتأملات يومية | Jesus Love</title><meta name=\"description\" content=\"آيات من الكتاب المقدس مع تأمل قصير لكل يوم\"><link rel=\"canonical\" href=\"{SITE}verses.html\"><link rel=\"stylesheet\" href=\"style.css\"></head><body><main><h1>آيات وتأملات يومية</h1><p><a href=\"./\">افتح تطبيق Jesus Love</a></p>\n{items}</main></body></html>\n"
    );

    let map = format!(
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n<url><loc>{SITE}</loc></url>\n<url><loc>{SITE}verses.html</loc></url>\n</urlset>\n"
    );
    let robots = format!("User-agent: *\nAllow: /\nSitemap: {SITE}sitemap.xml\n");

    for (file, body) in [("content.js", js), ("verses.html", page), ("sitemap.xml", map), ("robots.txt", robots)] {
        fs::write(file, body).map_err(|e| format!("{file}: {e}"))?;
    }
    println!("تم: {} رسالة، {} سؤال، {} عبارة", daily.len(), quiz.len(), notes.len());
    Ok(())
}

fn main() {
    if let Err(e) = run() {
        eprintln!("خطأ: {e}");
        exit(1);
    }
}
