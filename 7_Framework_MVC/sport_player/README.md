###################
What is Dexpress
###################

Dexpress is an Application Development Framework - a toolkit - for people
who build web sites using NodeJS and Express. 

*******************
Getting Started
*******************
DEPENDENCIES
Ff. are the list of minimum required dependencies to run the application smoothly.

  "dependencies": {
    "bcryptjs": "^2.4.3",
    "body-parser": "^1.20.2",
    "ejs": "^3.1.8",
    "express": "^4.18.2",
    "express-session": "^1.17.3",
    "mysql2": "^3.2.0",
    "path": "^0.12.7"
  }

INSTALLATION
Dexpress is a plug and play framework. Just copy the folder and start coding. just make sure you install all the required dependecies.

**************************
Folder Structure
**************************
There are three main folder of the Dexpress framework. 
    - application
    - node_modules
    - system

    -application            -editable files. all your MVC projects will be inside this folder
        -asset              -static folder for static files such as css stylesheets, scripts and images
            -images
            -scripts
            -stylesheets
        -controllers        -user Controller will extend the main BaseController 
        -models             -user Model will extend the main BaseModel
        -settings           -routes, host, database and sessions configuration will be inside these folder
        -views              -frontend files will be inside this folder. ex. index.html, index.ejs, home.ejs,etc.
    -node_modules           -default folder when stalling dependecies for the framework application
    -system                 -Noneditable (MUST) folder for the framework to run properly. all base controller, model, 
                            -profiler and validation is inside this forlder 


*******************
Server Requirements
*******************

NodeJS v18 or newer is recommended.
Express and dependecies listed in dependecy section
