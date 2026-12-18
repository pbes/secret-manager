//! Business domains. Each exposes a facade from its `mod.rs`; internals stay private.

pub mod administration;
pub mod audit;
pub mod directory;
pub mod identity;
pub mod secrets;
