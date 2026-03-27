var ws = new WebSocket("wss://echo.websocket.org");

//Initialize webSocket
ws.onopen = function(e) {
    console.log("Connected");
}

//Handle binary image data received on the WebSocket
ws.onmessage = function(e){
    var blob = e.data
    console.log("message: " + blob.size + " bytes");

    if (window.webkitURL) {
        URL = webkitURL
    }

    var uri = URL.createObjectURL(blob);
    var img = document.createElement("img");
    img.src = uri;
    document.body.appendChild(img);
}

// Handle Drop event
document.ondrop = function(e){
    document.body.style.backgroundColor = "#fff";
    try {
        e.preventDefault();
        handleFileDrop(e.dataTransfer.files[0]);
        return false;
    } catch (error) {
      console.log(error);  
    }
}

// provide a visual feedback for the drop area
document.ondragover = function(e) {
    e.preventDefault();
    document.body.style.backgroundColor = "#6fff41";
}

document.ondragleave = function(e){
    document.body.style.backgroundColor = "#fff";
}


// Read binary file content and send them over webSocket
function handleFileDrop(file){
    var reader = new FileReader();
    reader.readAsArrayBuffer(file);
    reader.onload = function() {
        console.log("sending: " + file.name);
        ws.send(reader.result);
    }
}