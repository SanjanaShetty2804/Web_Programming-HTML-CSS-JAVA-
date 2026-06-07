function enroll(id)
{
    var k = document.getElementById(id).value;

    alert("Welcome to " + k + " course. You are enrolled!");

    if(k == 'btech_ai_ml'){
        btech_ai_ml();
    }
    else if(k == 'btech_ds'){
        btech_ds();
    }                                                       
    else if(k == 'bba_ai'){
        bba_ai();
    }
    else{
        console.log("Select any course");
    }
}

function btech_ai_ml(){

    var data = `
    <tr>
        <td>B.Tech [AI + ML]</td>
    </tr>
    <tr>
        <td>You are successfully enrolled.</td>
    </tr>`;

    document.getElementById("result").innerHTML = data;
}

function btech_ds(){

    var data = `
    <tr>
        <td>B.Tech Data Science</td>
    </tr>
    <tr>
        <td>You are successfully enrolled.</td>
    </tr>`;

    document.getElementById("result").innerHTML = data;
}

function bba_ai(){

    var data = `
    <tr>
        <td>BBA in AI</td>
    </tr>
    <tr>
        <td>You are successfully enrolled.</td>
    </tr>`;

    document.getElementById("result").innerHTML = data;
}