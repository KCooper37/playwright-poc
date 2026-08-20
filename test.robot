*** Settings ***
Library    String

*** Keywords ***
My Kw
    [Arguments]    ${host}    ${user}    ${password}    ${db}
    Log    host=${host} user=${user} password=${password} db=${db}

*** Test Cases ***
Test Kw
    My Kw    host=127.0.0.1    user=root    password=    db=mortgage_db
