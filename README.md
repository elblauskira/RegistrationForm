Registration Form with Client-Side Validation

A lightweight web registration form built with semantic HTML, CSS, and JavaScript. The application intercepts 
form submissions to validate user input on the client side, display clear validation error messages, and dynamically render a 
personalized registration summary without reloading the page.

Features:

- Complete HTML Form Controls: Includes text inputs (`First Name`, `Last Name`), masked password input, radio buttons for preferred
  contact method (`Email`, `Phone`, `Text`), a country selection dropdown (`Poland`, `United Kingdom`, `United States`, `Canada`),
  a multi-line comment box, a newsletter subscription checkbox, and `Submit` / `Reset` buttons.
- Client-Side Validation: Validates required fields and enforces password complexity rules via regular expressions before processing
  the form.
- Dynamic DOM Updates: Displays formatted validation errors in `#errorMessages` when checks fail, or reveals `#resultContainer` with a
  customized confirmation message and resets the form upon success.
- Zero Dependencies: Built entirely with standard browser technologies—no external frameworks or libraries required.
