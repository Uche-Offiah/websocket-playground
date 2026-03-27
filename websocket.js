var ws = new WebSocket("wss://echo.websocket.org");

function setup(){

    output = document.getElementById("output");
    

    //Listen for the connection open event, then call the sendMessage function
    ws.onopen = function(e) {
        log("Connected");
        sendMessage("Hello to the world of Websocket!!!");
    }

    //Listen for the close connection event
    ws.onclose = function(e){
        log("Disconnected " + e.reason);
    }

    //Listen for connectiond errors
    ws.onerror = function(e) {
        log("Error: " + e);
    }

    //Listen for new message arriving on client
    ws.onmessage = function(e){
        log("Message recieved: " + e.data);
        ws.close();
    }
}

// send message function

function sendMessage(msg){
    ws.send(msg);
    log(msg);
}

function log(e){
    var paragraph = document.createElement("p");
    //paragraph.style.backgroundColor = "grey";
    paragraph.textContent = e;
    output.appendChild(paragraph);
}

setup();
