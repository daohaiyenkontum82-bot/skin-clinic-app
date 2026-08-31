// Xử lý màn hình khởi động
window.onload = function() {
    setTimeout(() => {
        const robot = document.getElementById('robot-greeting');
        robot.style.opacity = '0';
        setTimeout(() => {
            robot.style.display = 'none';
            document.getElementById('app').style.display = 'block';
        }, 500); 
    }, 1000); 
};

function nextStep(step) {
    document.querySelectorAll('.step').forEach(el => el.classList.remove('active'));
    document.getElementById('step' + step).classList.add('active');
}

function prevStep(step) {
    document.querySelectorAll('.step').forEach(el => el.classList.remove('active'));
    document.getElementById('step' + step).classList.add('active');
}

// BỘ NÃO JAVASCRIPT (ĐÃ BỔ SUNG THỜI GIAN CHỜ CHUẨN Y KHOA)
function generateExpertRoutine() {
    const skinType = document.querySelector('input[name="skinType"]:checked')?.value || "Chưa xác định";
    const env = document.querySelector('input[name="env"]:checked')?.value || "Chưa xác định";
    const makeup = document.querySelector('input[name="makeup"]:checked')?.value || "Mặt mộc";
    const conditions = Array.from(document.querySelectorAll('#step2 input[type="checkbox"]:checked')).map(cb => cb.value);
    const userItems = document.getElementById('user-products').value.split(',').map(item => item.trim()).filter(item => item !== "");

    // CÁC BIẾN LƯU TRỮ SẢN PHẨM CỤ THỂ CỦA NGƯỜI DÙNG
    const hasOilBalm = userItems.some(i => i.includes('dầu') || i.includes('sáp'));
    const hasMicellar = userItems.some(i => i.includes('nước tẩy trang') || i.includes('micellar'));

    let myCleanser = "Sữa rửa mặt";
    let myRemover = "Sản phẩm tẩy trang";
    let myToner = "";
    let mySerum = "";
    let mySunscreen = "Kem Chống Nắng";
    let myMoisturizer = "Kem/Gel dưỡng ẩm";
    let myBHA = "";
    let myTreatment = "";

    let analysisHTML = `<div class="protocol-box"><h4 style="color: var(--primary); margin-top:0;">1. Thẩm định chi tiết:</h4><ul class="product-list">`;
    
    if(userItems.length === 0) {
        analysisHTML += `<li>Chưa có dữ liệu sản phẩm. Hệ thống sẽ kê phác đồ bằng các hoạt chất tiêu chuẩn.</li>`;
    } else {
        userItems.forEach(item => {
            let lower = item.toLowerCase();

            // Đặc trị (BHA/AHA)
            if (lower.includes("bha") || lower.includes("aha")) {
                myBHA = item;
                analysisHTML += `<li class="keep"><span class="tag" style="background: var(--success);">Tốt</span> <strong>${item}:</strong> Giữ lại để tẩy da chết, gom cồi mụn.</li>`;
            } 
            // Trị Thâm/Viêm
            else if (lower.includes("derma") || lower.includes("azelaic") || lower.includes("megaduo")) {
                myTreatment = item;
                analysisHTML += `<li class="keep"><span class="tag" style="background: var(--success);">Tốt</span> <strong>${item}:</strong> Trị thâm, giảm viêm an toàn.</li>`;
            } 
            // Phục hồi
            else if (lower.includes("b5") || lower.includes("phục hồi") || lower.includes("serum")) {
                mySerum = item;
                analysisHTML += `<li class="keep"><span class="tag" style="background: var(--success);">Tốt</span> <strong>${item}:</strong> Giúp làm dịu và phục hồi màng bảo vệ da.</li>`;
            } 
            // Dưỡng ẩm
            else if (lower.includes("vaseline") || lower.includes("nivea") || lower.includes("dưỡng") || lower.includes("cream")) {
                if ((lower.includes("vaseline") || lower.includes("nivea")) && skinType === "Dầu") {
                    myMoisturizer = `<del style="color:red;">${item}</del> ➔ <strong>Gel dưỡng mỏng nhẹ</strong>`;
                    analysisHTML += `<li class="discard"><span class="tag" style="background: var(--danger);">Bỏ</span> <strong>${item}:</strong> Không hợp với da dầu, dễ gây bít tắc sinh mụn.</li>`;
                } else {
                    myMoisturizer = item;
                    analysisHTML += `<li class="keep"><span class="tag" style="background: #95a5a6;">Dưỡng ẩm</span> <strong>${item}:</strong> Dùng để khóa ẩm cuối chu trình.</li>`;
                }
            } 
            // Kem chống nắng
            else if (lower.includes("kcn") || lower.includes("chống nắng") || lower.includes("sunscreen") || lower.includes("biore")) {
                if (lower.includes("biore") && skinType === "Nhạy cảm") {
                    mySunscreen = `<del style="color:red;">${item}</del> ➔ <strong>KCN Lành tính (VD: Skin1004)</strong>`;
                    analysisHTML += `<li class="discard"><span class="tag" style="background: var(--warning);">Cân nhắc</span> <strong>${item}:</strong> Da nhạy cảm nên cẩn thận với cồn trong KCN này.</li>`;
                } else {
                    mySunscreen = item;
                    analysisHTML += `<li class="keep"><span class="tag" style="background: #f1c40f; color:#333;">Bảo vệ</span> <strong>${item}:</strong> Dùng tốt cho ban ngày.</li>`;
                }
            } 
            // Tẩy trang
            else if (lower.includes("tẩy trang") || lower.includes("micellar") || lower.includes("sáp") || lower.includes("dầu")) {
                if ((lower.includes("dầu") || lower.includes("sáp")) && conditions.includes("Mụn viêm")) {
                    myRemover = `<del style="color:red;">${item}</del> ➔ <strong>Nước tẩy trang</strong>`;
                    analysisHTML += `<li class="warn"><span class="tag" style="background: var(--warning);">Ngưng dùng</span> <strong>${item}:</strong> Đang có mụn sưng, nhũ hóa dầu sẽ làm vỡ mụn lây lan.</li>`;
                } else {
                    myRemover = item;
                    analysisHTML += `<li class="keep"><span class="tag" style="background: #3498db;">Làm sạch sâu</span> <strong>${item}:</strong> Tốt để hòa tan makeup và KCN.</li>`;
                }
            } 
            // Sữa rửa mặt
            else if (lower.includes("sữa rửa mặt") || lower.includes("srm") || lower.includes("cleanser") || lower.includes("cetaphil") || lower.includes("cerave")) {
                myCleanser = item;
                analysisHTML += `<li class="keep"><span class="tag" style="background: #3498db;">Làm sạch</span> <strong>${item}:</strong> Bước làm sạch cơ bản.</li>`;
            } 
            // Toner
            else if (lower.includes("toner") || lower.includes("nước hoa hồng")) {
                myToner = item;
                analysisHTML += `<li class="keep"><span class="tag" style="background: #9b59b6;">Cân bằng</span> <strong>${item}:</strong> Bước đệm cấp nước.</li>`;
            }
        });
    }
    analysisHTML += `</ul></div>`;

    let morning = [];
    let evening = [];
    let warnings = [];

    // --- LẮP RÁP LỊCH TRÌNH (KÈM THỜI GIAN CHỜ) ---
    
    // BUỔI SÁNG
    if (skinType === "Dầu") morning.push(`<strong>Rửa mặt:</strong> Dùng <em>${myCleanser}</em> massage khoảng 1 phút để làm sạch dầu thừa ban đêm.`);
    else morning.push(`<strong>Rửa mặt:</strong> Chỉ cần rửa nước ấm hoặc dùng <em>${myCleanser}</em> massage nhẹ 30 giây.`);
    
    if (myToner) morning.push(`<strong>Cân bằng:</strong> Thoa <em>${myToner}</em>. <em>(Đợi 1-2 phút cho da ráo bớt)</em>.`);
    if (mySerum) morning.push(`<strong>Phục hồi:</strong> Thoa <em>${mySerum}</em> trên nền da hơi ẩm. <em>(BẮT BUỘC đợi 2-3 phút cho serum thấm hoàn toàn vào da để không bị vón cục bước sau)</em>.`);
    
    if (makeup !== "Mặt mộc") {
        let kcnDisplay = mySunscreen === "Kem Chống Nắng" 
            ? (skinType === "Dầu" ? "Kem Chống Nắng <em>(Gợi ý mua: La Roche-Posay hoặc SVR)</em>" : "Kem Chống Nắng <em>(Gợi ý mua: Skin1004)</em>") 
            : mySunscreen;
        morning.push(`<strong>Chống nắng:</strong> Thoa <em>${kcnDisplay}</em> (Lượng đủ 2 đốt ngón tay, vỗ nhẹ nhàng thay vì miết). <em>(Nên đợi 3-5 phút cho KCN set lại trên da trước khi ra ngoài/makeup)</em>.`);
    } else {
        morning.push(`<strong>Dưỡng ẩm:</strong> Thoa <em>${myMoisturizer}</em> để bảo vệ da khi ở nhà.`);
    }

    // BUỔI TỐI
    if (makeup !== "Mặt mộc") {
        let removerDisplay = myRemover === "Sản phẩm tẩy trang"
            ? "<span style='color:red;'>⚠️ BẠN THIẾU TẨY TRANG!</span> <em>(Gợi ý mua: Nước tẩy trang L'Oreal / Bioderma)</em>"
            : myRemover;
        
        let noteNhuHoa = (!myRemover.includes("<del>") && (myRemover.toLowerCase().includes("dầu") || myRemover.toLowerCase().includes("sáp"))) 
            ? " <em>(Massage tay khô mặt khô 2 phút ➔ Thêm nước ấm nhũ hóa 1 phút)</em>" 
            : " <em>(Lau nhẹ nhàng 2-3 bông cho đến khi bông trắng)</em>";
        
        evening.push(`<strong>Tẩy trang:</strong> Dùng <em>${removerDisplay}</em>${noteNhuHoa}.`);
    } else if (myRemover !== "Sản phẩm tẩy trang") {
        evening.push(`<strong>Tẩy trang:</strong> Dùng <em>${myRemover}</em> để làm sạch bụi bẩn và bã nhờn.`);
    }

    evening.push(`<strong>Rửa mặt:</strong> Làm sạch lại bằng <em>${myCleanser}</em> <em>(Tạo bọt kỹ, massage toàn mặt đúng 1 phút rồi rửa với nước mát)</em>.`);

    if (conditions.includes("Mụn ẩn") || conditions.includes("Lỗ chân lông") || conditions.includes("Mụn đầu đen")) {
        let bhaDisplay = myBHA ? myBHA : "BHA 2% <em>(Gợi ý mua: Paula's Choice)</em>";
        evening.push(`<strong>Tẩy da chết:</strong> Thoa <em>${bhaDisplay}</em>. <em>(BẮT BUỘC đợi 15-20 phút cho axit hoạt động và hạ pH da, không bôi bước tiếp theo ngay)</em>. Dùng 2-3 tối/tuần.`);
    }
    
    if (conditions.includes("Mụn viêm") || conditions.includes("Thâm đỏ")) {
        let treatDisplay = myTreatment ? myTreatment : "Kem trị mụn/thâm <em>(Gợi ý mua: Derma Forte / Megaduo)</em>";
        evening.push(`<strong>Đặc trị:</strong> Chấm <em>${treatDisplay}</em> trực tiếp lên vùng bị mụn. <em>(Đợi 3-5 phút cho kem se và ráo lại)</em>.`);
    }

    evening.push(`<strong>Khóa ẩm:</strong> Thoa <em>${myMoisturizer}</em> toàn mặt làm bước cuối cùng. <em>(Đợi 10-15 phút trước khi đi ngủ để kem không dính ra gối)</em>.`);

    if (conditions.includes("Sẹo rỗ")) {
        warnings.push("<strong>Sẹo rỗ:</strong> Mỹ phẩm thoa ngoài hầu như KHÔNG có tác dụng làm đầy sẹo rỗ. Bạn cần đến các phương pháp y khoa (Laser, Cắt đáy sẹo).");
    }

    // Xuất HTML
    analysisHTML += `<div class="protocol-box">
        <h4 style="color: var(--primary); margin-top:0;">2. Phác đồ Hằng ngày:</h4>
        <div style="font-size: 14px; background: white; padding: 12px; border-radius: 8px; margin-bottom: 10px; border-left: 3px solid #f1c40f;">
            <strong>🌞 Buổi sáng:</strong><ol style="margin-top: 5px; padding-left: 20px; line-height: 1.6;">
                ${morning.map(step => `<li>${step}</li>`).join("")}
            </ol>
        </div>
        <div style="font-size: 14px; background: white; padding: 12px; border-radius: 8px; border-left: 3px solid #34495e;">
            <strong>🌙 Buổi tối:</strong><ol style="margin-top: 5px; padding-left: 20px; line-height: 1.6;">
                ${evening.map(step => `<li>${step}</li>`).join("")}
            </ol>
        </div>
    </div>`;

    if (warnings.length > 0) {
        analysisHTML += `<div class="protocol-box" style="border-left-color: var(--warning);">
            <h4 style="color: var(--warning); margin-top:0;">⚠️ Lưu ý quan trọng:</h4>
            <ul style="font-size: 13px; color: #444; padding-left: 20px; line-height: 1.6;">
                ${warnings.map(w => `<li style="margin-bottom:5px;">${w}</li>`).join("")}
            </ul>
        </div>`;
    }

    document.getElementById('dynamic-content').innerHTML = analysisHTML;
    document.querySelectorAll('.step').forEach(el => el.classList.remove('active'));
    document.getElementById('result-step').classList.add('active');
}