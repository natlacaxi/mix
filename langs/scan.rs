use std::fs;
fn main(){let l:Vec<String>=fs::read_dir("music").unwrap().filter_map(|e|e.ok()).map(|e|format!("\"{}\"",e.file_name().to_string_lossy())).collect();println!("[{}]",l.join(","));}
