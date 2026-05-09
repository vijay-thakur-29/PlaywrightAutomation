// Statements or Conditions

// Consition statements in TS allow us to execute different block {} of code based on different conditions.

// if statement
// if else statement
// if else if else statement
// switch statement

//=========================================================================

// 1. if statement

if(5>10)
{
    console.log("5 is greater than 10");
}

if(5>3)
{
    console.log("5 is greater than 3");
}

//=========================================================================

// 2. if else statement
// code to be executed if condition is true

if(5>10)
{
    console.log("5 is less than 10");
}
else
{
    console.log("10 is greater than 5")
}

//=========================================================================

// 3. if else if else statement

let browser="chrome1"

if(browser=="chrome")
{
    console.log("You are using chrome browser");
}
else if(browser=="firefox")
    {
        console.log("You are using the firefox browser")
    }
    else
    {
        console.log("You are using other browsers");
    }


//=========================================================================

// 4. Switch statement

let browserName="chrome"
switch(browserName)
{
    case "chrome":
        console.log("you are using the chrome browser",browserName)
        break;
        case "firefox":
            console.log("you are using the chrome browser",browserName)
            break;
            default: console.log("Nothing")
            break;
}