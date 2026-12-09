
// Upload student files

function uploadFile() {

    let fileInput = document.getElementById("fileInput");

    let file = fileInput.files[0];

    if (!file) {
        alert("Please select a file first!");
        return;
    }

    let files = JSON.parse(localStorage.getItem("files")) || [];

    files.push(file.name);

    localStorage.setItem("files", JSON.stringify(files));

    displayFiles();

    fileInput.value = "";

    alert("File added successfully!");
}


// Display uploaded files

function displayFiles() {

    let files = JSON.parse(localStorage.getItem("files")) || [];

    let fileList = document.getElementById("fileList");

    fileList.innerHTML = "";

    files.forEach(function(file, index) {

        let li = document.createElement("li");

        li.textContent = file + " ";

        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {

            files.splice(index, 1);

            localStorage.setItem("files", JSON.stringify(files));

            displayFiles();
        };

        li.appendChild(deleteButton);

        fileList.appendChild(li);

    });
}


// Submit college issues

document.getElementById("issueForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("studentName").value;

    let type = document.getElementById("issueType").value;

    let description = document.getElementById("issueDescription").value;

    let issues = JSON.parse(localStorage.getItem("issues")) || [];

    let issue = {
        name: name,
        type: type,
        description: description,
        status: "Pending"
    };

    issues.push(issue);

    localStorage.setItem("issues", JSON.stringify(issues));

    displayIssues();

    this.reset();

    alert("Your issue has been submitted!");

});


// Display reported issues

function displayIssues() {

    let issues = JSON.parse(localStorage.getItem("issues")) || [];

    let issueList = document.getElementById("issueList");

    issueList.innerHTML = "";

    issues.forEach(function(issue) {

        let li = document.createElement("li");

        li.textContent =
            issue.name + " - " +
            issue.type + " - " +
            issue.description + " - Status: " +
            issue.status;

        issueList.appendChild(li);

    });

}


// Load saved records when website opens

displayFiles();

displayIssues();
