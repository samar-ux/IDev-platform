use candid::{candid_method};
use ic_cdk::query;

#[query]
#[candid_method(query)]
pub fn greet(name: String) -> String {
    format!("Hello, {name}! Welcome to Web3Ship on ICP.")
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_greet() {
        assert_eq!(greet("Alice".to_string()), "Hello, Alice! Welcome to Web3Ship on ICP.");
    }
}