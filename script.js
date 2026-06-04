const form = document.getElementById("uploadForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const jd = document.getElementById("jd").files[0];
    const resumes = document.getElementById("resumes").files;

    const status = document.getElementById("status");

    status.innerHTML = "Uploading...";

    const formData = new FormData();

    formData.append("jobDescription", jd);

    for (let i = 0; i < resumes.length; i++) {
        formData.append("resumes", resumes[i]);
    }

    try {

        const response = await fetch(
            "https://snehaa30.app.n8n.cloud/webhook-test/resume-upload",
            {
                method: "POST",
                body: formData
            }
        );

        const result = await response.text();

        status.innerHTML =
            "✅ Files submitted successfully";

    }
    catch (error) {

        status.innerHTML =
            "❌ Upload failed";

        console.error(error);

    }

});