import { useState } from 'react';
import qrpng from "./assets/qrpng.png";
import './App.css'

function App() {
  const url = import.meta.env.VITE_QR_CODE_URL;
  const [inp, setInp] = useState("")
  const [imgUrl, setImgUrl] = useState("")

  const genBtn = () => {
    if (!inp) {
      alert('Enter text or URL first!');
    } else {
      setImgUrl(url + inp.target.value);
      setTimeout(() => {
        qrPopup.classList.add('show');
        mainContainer.classList.add('opacity');
      }, 1000)
    }
  };

  const closeBtn = () => {
    qrPopup.classList.remove('show');
    mainContainer.classList.remove('opacity');
  };

  const downloadUrl = () => {
    setImgUrl(url + inp.target.value);
    fetch(imgUrl)
      .then((res) => res.blob())
      .then((blob) => {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'qr.jpg';
        link.click();
      })
  }

  return (
    <>
      <section id="mainContainer">
        <div className="sidebar">
          <img src={qrpng} alt="qr png" />
          <div className="textContainer">
            <h1>Generate QR Code</h1>
            <p>Just in one click</p>
          </div>
        </div>
        <div className="homeContainer">
          <div className="home">
            <h2>Enter Text or URL</h2>
            <input type="text" id="qrInput" onChange={setInp} placeholder="Text or URL" />
            <button id="generateBtn" onClick={genBtn}>Generate QR Code</button>
          </div>
        </div>
      </section>
      <div id="qrPopup">
        <h2>QR Generated</h2>
        <img src={imgUrl} alt="qr image" id="qrImg" />
        <button id="downloadBtn" onClick={downloadUrl}>Download QR</button>
        <button id="closeBtn" onClick={closeBtn}>Close</button>
      </div>
    </>
  )
}

export default App
