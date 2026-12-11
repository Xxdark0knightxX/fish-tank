
void registerRoute() {
  // For every resource available on the server, we need to create a ResourceNode
  // The ResourceNode links URL and HTTP method to a handler function
  ResourceNode *nodeRoot = new ResourceNode("/", "GET", &handleRoot);
  ResourceNode *node404 = new ResourceNode("", "GET", &handle404);

  ResourceNode *resourceIconRoot = new ResourceNode("/vite.svg", "GET", &handleIconRoot);
  ResourceNode *resourceJsRoot = new ResourceNode("/index.js", "GET", &handleJsRoot);
  ResourceNode *update = new ResourceNode("/update", "POST", &handleUpdate);

  // path /
  secureServer.registerNode(nodeRoot);
  insecureServer.registerNode(nodeRoot);
  // path /index.js
  secureServer.registerNode(resourceJsRoot);
  insecureServer.registerNode(resourceJsRoot);
  // path /update
  secureServer.registerNode(update);
  insecureServer.registerNode(update);

  // The websocket handler can be linked to the server by using a WebsocketNode:
  // (Note that the standard defines GET as the only allowed method here,
  // so you do not need to pass it explicitly)
  WebsocketNode *chatNode = new WebsocketNode("/chat", &ChatHandler::create);

  // Adding the node to the server works in the same way as for all other nodes
  secureServer.registerNode(chatNode);
  insecureServer.registerNode(chatNode);
  // Finally, add the 404 not found node to the server.
  // The path is ignored for the default node.
  secureServer.setDefaultNode(node404);
  insecureServer.setDefaultNode(node404);

}

// The following HTML code will present the chat interface.
void handleRoot(HTTPRequest *req, HTTPResponse *res) {
  res->setHeader("Control-Allow-Origin", "*");
  res->setHeader("Connection", "close");
  File file = SD.open("/index.html");
  if (!file) {
    Serial.println("Failed to open file for reading");
    return;
  }

  Serial.print("Read from file: ");
  unsigned long timeOut = millis();
  const int size = 200;
  while (file.available()) {
    char data[size];
    int byteRead = file.readBytes(data, size);
    res->write((uint8_t *)data, byteRead);
    if (millis() - timeOut >= (1000 * 60 * 2)) {
      Serial.println("time out");
      file.close();
      return;
    }
  }
  file.close();
}

void handleJsRoot(HTTPRequest *req, HTTPResponse *res) {
  // Status code is 200 OK by default.
  // We want to deliver a simple HTML page, so we send a corresponding content type:
  res->setHeader("Control-Allow-Origin", "*");
  res->setHeader("Connection", "close");
  res->setHeader("Content-Type", "text/javascript");
  File file = SD.open("/index.js");
  if (!file) {
    Serial.println("Failed to open file for reading");
    //file.setTimeout(1000*60*60);
    return;
  }

  Serial.print("Read from file: ");
  unsigned long timeOut = millis();
  unsigned long t = (1000 * 80);
  while (file.available()) {
    char data[200];
    int byteRead = file.readBytes(data, 200);
    res->write((uint8_t *)data, byteRead);
    //Serial.println(file.readString());

    if (millis() - timeOut >= t) {
      Serial.println("time out");
      file.close();
      return;
    }
  }
  file.close();
}

void handleIconRoot(HTTPRequest *req, HTTPResponse *res) {
  // Status code is 200 OK by default.
  // We want to deliver a simple HTML page, so we send a corresponding content type:
  res->setHeader("Connection", "close");
  File file = SD.open("/vite.svg");
  if (!file) {
    Serial.println("Failed to open file for reading");
    //res->setHeader("Content-Length", file.size()+"");
    return;
  }

  Serial.print("Read from file: ");
  unsigned long timeOut = millis();
  unsigned long t = (1000 * 80);
  while (file.available()) {
    char data[255];
    int byteRead = file.readBytes(data, 255);
    res->write((uint8_t *)data, byteRead);
    if (millis() - timeOut >= t) {
      Serial.println("time out");
      file.close();
      return;
    }
  }
  file.close();
}

void handle404(HTTPRequest *req, HTTPResponse *res) {
  // Discard request body, if we received any
  // We do this, as this is the default node and may also server POST/PUT requests
  req->discardRequestBody();

  // Set the response status
  res->setStatusCode(301);  //redirect to index
  res->setHeader("Control-Allow-Origin", "*");


  File file = SD.open("/index.html");
  if (!file) {
    Serial.println("Failed to open file for reading");
    return;
  }

  Serial.print("Read from file: ");
  unsigned long timeOut = millis();
  const int size = 200;
  while (file.available()) {
    char data[size];
    int byteRead = file.readBytes(data, size);
    res->write((uint8_t *)data, byteRead);
    if (millis() - timeOut >= (1000 * 60)) {
      Serial.println("time out");
      file.close();
      return;
    }
  }
  file.close();
}


void middlewareAuthentication(HTTPRequest *req, HTTPResponse *res, std::function<void()> next) {
  // Unset both headers to discard any value from the client
  // This prevents authentication bypass by a client that just sets X-USERNAME
  req->setHeader(HEADER_USERNAME, "");
  req->setHeader(HEADER_GROUP, "");

  // Get login information from request
  // If you use HTTP Basic Auth, you can retrieve the values from the request.
  // The return values will be empty strings if the user did not provide any data,
  // or if the format of the Authorization header is invalid (eg. no Basic Method
  // for Authorization, or an invalid Base64 token)
  std::string reqUsername = req->getBasicAuthUser();
  std::string reqPassword = req->getBasicAuthPassword();

  // If the user entered login information, we will check it
  if (reqUsername.length() > 0 && reqPassword.length() > 0) {

    // _Very_ simple hardcoded user database to check credentials and assign the group
    bool authValid = true;
    std::string group = "";
    if (reqUsername == "admin" && reqPassword == "secret") {
      group = "ADMIN";
    } else if (reqUsername == "user" && reqPassword == "test") {
      group = "USER";
    } else {
      authValid = false;
    }

    // If authentication was successful
    if (authValid) {
      // set custom headers and delegate control
      req->setHeader(HEADER_USERNAME, reqUsername);
      req->setHeader(HEADER_GROUP, group);

      // The user tried to authenticate and was successful
      // -> We proceed with this request.
      next();
    } else {
      // Display error page
      res->setStatusCode(401);
      res->setStatusText("Unauthorized");
      res->setHeader("Content-Type", "text/plain");

      // This should trigger the browser user/password dialog, and it will tell
      // the client how it can authenticate
      res->setHeader("WWW-Authenticate", "Basic realm=\"ESP32 privileged area\"");

      // Small error text on the response document. In a real-world scenario, you
      // shouldn't display the login information on this page, of course ;-)
      res->println("401. Unauthorized (try admin/secret or user/test)");

      // NO CALL TO next() here, as the authentication failed.
      // -> The code above did handle the request already.
    }
  } else {
    // No attempt to authenticate
    // -> Let the request pass through by calling next()
    next();
  }
}

/**
 * This function plays together with the middlewareAuthentication(). While the first function checks the
 * username/password combination and stores it in the request, this function makes use of this information
 * to allow or deny access.
 *
 * This example only prevents unauthorized access to every ResourceNode stored under an /internal/... path.
 */
void middlewareAuthorization(HTTPRequest *req, HTTPResponse *res, std::function<void()> next) {
  // Get the username (if any)
  std::string username = req->getHeader(HEADER_USERNAME);

  // Check that only logged-in users may get to the internal area (All URLs starting with /internal)
  // Only a simple example, more complicated configuration is up to you.
  if (username == "" && req->getRequestString().substr(0, 9) == "/internal") {
    // Same as the deny-part in middlewareAuthentication()
    res->setStatusCode(401);
    res->setStatusText("Unauthorized");
    res->setHeader("Content-Type", "text/plain");
    res->setHeader("WWW-Authenticate", "Basic realm=\"ESP32 privileged area\"");
    res->println("401. Unauthorized (try admin/secret or user/test)");

    // No call denies access to protected handler function.
  } else {
    // Everything else will be allowed, so we call next()
    next();
  }
}

void handleUpdate(HTTPRequest *req, HTTPResponse *res) {
  Serial.println("\n update");
  IS_UPDATING = true;
  // First, we need to check the encoding of the form that we have received.
  // The browser will set the Content-Type request header, so we can use it for that purpose.
  // Then we select the body parser based on the encoding.
  // Actually we do this only for documentary purposes, we know the form is going
  // to be multipart/form-data.
  HTTPBodyParser *parser;
  std::string contentType = req->getHeader("Content-Type");

  // The content type may have additional properties after a semicolon, for exampel:
  // Content-Type: text/html;charset=utf-8
  // Content-Type: multipart/form-data;boundary=------s0m3w31rdch4r4c73rs
  // As we're interested only in the actual mime _type_, we strip everything after the
  // first semicolon, if one exists:
  size_t semicolonPos = contentType.find(";");
  if (semicolonPos != std::string::npos) {
    contentType = contentType.substr(0, semicolonPos);
  }

  // Now, we can decide based on the content type:
  if (contentType == "multipart/form-data") {
    parser = new HTTPMultipartBodyParser(req);
  } else {
    Serial.printf("Unknown POST Content-Type: %s\n", contentType.c_str());
    return;
  }
  res->setStatusCode(200);
  res->setHeader("Content-Type", "application/json");
  unsigned long timeOut = millis();
  unsigned long t = (1000 * 60);
  std::string pathName;
  while (parser->nextField()) {
    if (millis() - timeOut >= t) {
      Serial.println("time out");
      return;
    }
    std::string name = parser->getFieldName();
    std::string filename = parser->getFieldFilename();
    std::string mimeType = parser->getFieldMimeType();
    // We log all three values, so that you can observe the upload on the serial monitor:
    Serial.printf("handleFormUpload: field name='%s', filename='%s', mimetype='%s'\n", name.c_str(), filename.c_str(), mimeType.c_str());

    if (name == "bin") {
      SD.remove("/firmware.bin");
      pathName = "/firmware.bin";
    } else if (name == "js") {
      SD.remove("/index.js");
      pathName = "/index.js";
    } else if (name == "html") {
      SD.remove("/index.html");
      pathName = "/index.html";
    }

    unsigned long timeOutSaveFile = millis();
    unsigned long tFile = (1000 * 200);
    size_t fileLength = 0;

    File file = SD.open(pathName.c_str(), FILE_APPEND);
    while (!parser->endOfField()) {
      if ((millis() - timeOutSaveFile) >= tFile) {
        Serial.println("time out");
        file.close();
        return;
      }
      byte buf[512];
      size_t readLength = parser->read(buf, 512);
      file.write(buf, readLength);
      fileLength += readLength;
    }
    file.close();
  }

  //res->println("{\"data\":\"test\"}");
  delete parser;
  //update firmware
  updateFromFS(SD, "/firmware.bin");
}

void append_chunk(std::string &s, const uint8_t *chunk, size_t chunk_num_bytes) {
  s.append((char *)chunk, chunk_num_bytes);
}