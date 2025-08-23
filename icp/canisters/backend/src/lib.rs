use ic_cdk::query;

#[query]
pub fn greet(name: String) -> String {
    format!("Hello, {}!", name)
}