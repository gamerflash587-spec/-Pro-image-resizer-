function resizeImage() {
  const fileInput = document.getElementById("imageInput");
  const targetSize = document.getElementById("targetSize").value;
  const sizeType = document.getElementById("sizeType").value;

  if (!fileInput.files[0] || !targetSize) {
    alert("Please select image and size");
    return;
  }

  const img = new Image();
  const reader = new FileReader();

  reader.onload = function (e) {
    img.src = e.target.result;
  };

  img.onload = function () {
    const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);

    let quality = 0.9;
    let targetBytes = sizeType === "kb" 
      ? targetSize * 1024 
      : targetSize * 1024 * 1024;

    let resizedImage;

    do {
      resizedImage = canvas.toDataURL("image/jpeg", quality);
      quality -= 0.05;
    } while (resizedImage.length > targetBytes && quality > 0.1);

    document.getElementById("downloadLink").href = resizedImage;
    document.getElementById("downloadLink").style.display = "block";
  };

  reader.readAsDataURL(fileInput.files[0]);
}
