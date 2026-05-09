
//Locators: To identify the element on the web page is known as locators.

// Dummy Website : https://practicetestautomation.com/practice-test-login/

// <input type="password" name="password" id="pssword">

//input - tagname
// type, name and id - attribute of an element
// password - value of the attribute resp

//There are 3 ways in playwright to get the locators.

// 1. CSS selector
// 2. xpath
// 3. Playwright getBy locators
// 4. getBy Role - Works on the role of an element - button, textbox, checkbox, heading, link,
//radio,menuitem


//Preceeding means elder
//Following means younger

//getByText : Identify the element by using the text value (contains)
//page.getByText('ads',{exact:true})

//getByLabel : to locate a form control by associated label's text.
//page.getByLabel("UserName").fill("Secret")

//getByPlaceholder: to locate an input by "placeholder" as an attribute
//page.getByPlaceholder('First Name')

//GetByAltText : to locate an element, usually image, by its text alternative. 
// (alt as an attribute)

//getByTitle : to locate an element by its "Title" attribute

//getByTestId : to locate an element based on its "data-testid" attribute.

//page.getByRole('radio',{name:'female'}) to locate by explicit and implicit accessibility attributes

// await page.locator("#id") - To find the multiple element with same name. 
// Same like "findelements in selenium"






