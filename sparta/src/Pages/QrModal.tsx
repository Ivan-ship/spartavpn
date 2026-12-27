import { QRCodeSVG } from "qrcode.react";
import "./QrModal.css"


interface QrModalProps{
    url: string;
    onClose: () => void;
}

function QrModal({url, onClose}: QrModalProps){
    return(
       <div className="qr-container" onClick={onClose}>
            <div className="qr-modal" onClick={(e) => e.stopPropagation()}>
                <h1>Подключение по QR</h1>

                <div className="qr-image">
                    <QRCodeSVG
                        value={url}
                        size={400}
                        level="H"
                        bgColor="#ffffff"
                        fgColor="#000000"
                    />
                </div>

                <p>
                    Отсканируй камерой VPN-приложения на
                    другом устройстве — ссылка подписки
                    добавится автоматически.
                </p>

                <button onClick={onClose}>
                    Закрыть
                </button>
            </div>
       </div> 
    )
}

export default QrModal