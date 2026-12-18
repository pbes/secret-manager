use std::path::{Path, PathBuf};

use walkdir::WalkDir;

pub struct SourceFile {
    pub path: PathBuf,
    /// Path relative to the project root, with `/` separators.
    pub relative: String,
    pub text: String,
}

pub fn rust_files(root: &Path) -> Vec<SourceFile> {
    let dirs = ["src", "tests", "database", "tools/arch-check/src"];

    dirs.iter().flat_map(|dir| files_with_extension(root, dir, &["rs"])).collect()
}

pub fn frontend_files(root: &Path) -> Vec<SourceFile> {
    files_with_extension(root, "resources/js", &["ts", "tsx"])
}

fn files_with_extension(root: &Path, dir: &str, extensions: &[&str]) -> Vec<SourceFile> {
    WalkDir::new(root.join(dir))
        .into_iter()
        .filter_map(Result::ok)
        .filter(|entry| entry.file_type().is_file())
        .filter(|entry| has_extension(entry.path(), extensions))
        .filter_map(|entry| read(root, entry.path()))
        .collect()
}

fn has_extension(path: &Path, extensions: &[&str]) -> bool {
    path.extension().and_then(|extension| extension.to_str()).is_some_and(|extension| extensions.contains(&extension))
}

fn read(root: &Path, path: &Path) -> Option<SourceFile> {
    let text = std::fs::read_to_string(path).ok()?;
    let relative = path.strip_prefix(root).ok()?.to_string_lossy().replace('\\', "/");

    Some(SourceFile { path: path.to_path_buf(), relative, text })
}
