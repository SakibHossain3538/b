const asyncHandler = (requestHandler) => {
   return (req, res, next) => {
      Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err));
   };
}
export {asyncHandler}
// asyncHandler যেকোনো request handler (controller) নেয়।
// সেটাকে Promise.resolve(...) দিয়ে promise আকারে চালায়।
// যদি error হয় → .catch(next) দিয়ে Express-এর error-handling middleware-এ পাঠিয়ে দেয়।
// asyncHandler যেকোনো request handler (controller) নেয়।
// সেটাকে Promise.resolve(...) দিয়ে promise আকারে চালায়।
// যদি error হয় → .catch(next) দিয়ে Express-এর error-handling middleware-এ পাঠিয়ে দেয়।