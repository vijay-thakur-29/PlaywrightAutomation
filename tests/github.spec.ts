//If the repository is not created then follow the below steps.

//Download the git
//https://git-scm.com/install/windows

//To check the version of Git. Go to Visual code and run the above command.
//Git --version
//git status
//git branch - to check the branch exists

//git init  - Initialize a new git repo inside your local project directory.
//git add . - Add all the files in your local git area
//git commit -m "first commit" - Commit the changes to the local git with a message.
//git branch -M master - Create a new branch named as "master"
//git branch - List all the branches that in your repository.
//git remote add origin https://github.com/vijay-thakur-29/PlaywrightAutomation.git - Add a remote repo to your local repo and 
//link it with the remote repo
//git push -u origin master - Push the commited changes from the local "master" branch to remote repository
//===================================================================================================================

//If the repository is already available.
//1) Clone the repository in your local system

//git clone https://github.com/vijay-thakur-29/PlaywrightAutomation.git

//2) Install all the dependencies - npm install

//3) Create a new branch from the master for your test automation work - git checkout -b <branchname> -git checkout -b LoginPage

//4) Make the changes in the code and save the file

//5) git status - validate all the files that you have changed

//6) git add . - Add all the files in your local git

/*OR

for Specific files

git add tests/github.spec.ts

7) git commit -m "added one file under login page"
   7.1 - Switch to the master branch - git checkout master
   7.2 - Pull all the latest changes from remote master branch to local master - git pull origin master
   7.3 - Switched back to your feature - git checkout LoginPage
   7.4 - Merge master branch to LoginPage branch - git merge master*/
// 8) Push the change to the remote branch - git push origin LoginPage















