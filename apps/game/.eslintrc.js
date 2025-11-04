module.exports = {
    "extends": "airbnb",
    "installedESLint": true,
    "plugins": [
        "react"
    ],
    "rules": {
        "react/jsx-filename-extension": [2, { extensions: ['.js','.jsx'] }],
        "func-names": [0],
        "new-cap": [2, { newIsCap: true ,capIsNew: true, capIsNewExceptions: ['List', 'Map']}],
        "linebreak-style": [0],
        // Treat unused variables as warnings instead of errors.
        // Also ignore specific variable names that are intentionally unused in this project
        // (e.g. i18n, lan). Adjust the pattern if you want to ignore other names.
        "no-unused-vars": [
            "warn",
            {
                "varsIgnorePattern": "^(i18n|lan)$",
                "args": "none",
                "caughtErrors": "none"
            }
        ]
    },
    "env": {
        "browser": true
    }
};