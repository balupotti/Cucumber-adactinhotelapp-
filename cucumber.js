module.exports ={
    default:{
        require:[
            "tests/steps/*.step.js",
            "tests/support/exection.js",
            "tests/support/hooks.js"
        ],
        paths:["tests/features/*.feature"],
        publishQuiet:true,
        format:["progress",
            "html:reports/cucumber-report.html"
        ]
    }

}