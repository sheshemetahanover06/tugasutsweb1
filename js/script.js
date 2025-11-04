// Fungsi untuk menampilkan greeting berdasarkan waktu
function showGreeting() {
    const hour = new Date().getHours();
    let greeting = '';
    
    if (hour < 12) {
        greeting = 'Selamat Pagi';
    } else if (hour < 15) {
        greeting = 'Selamat Siang';
    } else if (hour < 19) {
        greeting = 'Selamat Sore';
    } else {
        greeting = 'Selamat Malam';
    }
    
    const greetingElement = document.getElementById('greeting');
    const timeElement = document.getElementById('dashboardTime');
    
    if (greetingElement) {
        greetingElement.textContent = `${greeting}!`;
    }
    
    if (timeElement) {
        timeElement.textContent = new Date().toLocaleString('id-ID');
    }
}

// Fungsi untuk modal
function initModals() {
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.close');

    // Close modal
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            modal.style.display = 'none';
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
}

// Login functionality
function initLogin() {
    const loginForm = document.getElementById('loginForm');
    const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
    const registerBtn = document.getElementById('registerBtn');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Cek kredensial dari dataPengguna
            const user = dataPengguna.find(u => u.email === email && u.password === password);
            
            if (user) {
                alert(`Login berhasil! Selamat datang ${user.nama}`);
                window.location.href = 'dashboard.html';
            } else {
                alert('Email/password yang anda masukkan salah');
            }
        });
    }
    
    if (forgotPasswordBtn) {
        forgotPasswordBtn.addEventListener('click', () => {
            document.getElementById('forgotPasswordModal').style.display = 'block';
        });
    }
    
    if (registerBtn) {
        registerBtn.addEventListener('click', () => {
            document.getElementById('registerModal').style.display = 'block';
        });
    }
}

// Display books in stok.html
function displayBooks() {
    const booksContainer = document.getElementById('booksContainer');
    
    if (booksContainer) {
        booksContainer.innerHTML = '';
        
        dataKatalogBuku.forEach(book => {
            const bookCard = document.createElement('div');
            bookCard.className = 'book-card';
            bookCard.innerHTML = `
                <img src="${book.cover}" alt="${book.namaBarang}" class="book-cover" 
                     onerror="this.src='https://via.placeholder.com/300x200/4A90E2/FFFFFF?text=COVER+BUKU'; this.alt='Cover tidak tersedia'">
                <div class="book-info">
                    <h3>${book.namaBarang}</h3>
                    <div class="book-meta">
                        <div><strong>Kode:</strong> ${book.kodeBarang}</div>
                        <div><strong>Jenis:</strong> ${book.jenisBarang}</div>
                        <div><strong>Edisi:</strong> ${book.edisi}</div>
                        <div><strong>Stok:</strong> ${book.stok}</div>
                    </div>
                    <div class="book-price">${book.harga}</div>
                </div>
            `;
            booksContainer.appendChild(bookCard);
        });
    }
}

// Add book functionality
function initAddBook() {
    const addBookBtn = document.getElementById('addBookBtn');
    const addBookForm = document.getElementById('addBookForm');
    const cancelAddBtn = document.getElementById('cancelAddBtn');
    const newBookForm = document.getElementById('newBookForm');
    
    if (addBookBtn && addBookForm) {
        addBookBtn.addEventListener('click', () => {
            addBookForm.style.display = 'block';
        });
    }
    
    if (cancelAddBtn && addBookForm) {
        cancelAddBtn.addEventListener('click', () => {
            addBookForm.style.display = 'none';
            newBookForm.reset();
        });
    }
    
    if (newBookForm) {
        newBookForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const newBook = {
                kodeBarang: document.getElementById('newKode').value,
                namaBarang: document.getElementById('newNama').value,
                jenisBarang: document.getElementById('newJenis').value,
                edisi: document.getElementById('newEdisi').value,
                stok: parseInt(document.getElementById('newStok').value),
                harga: document.getElementById('newHarga').value,
                cover: document.getElementById('newCover').value || 'img/logo.jpg'
            };
            
            dataKatalogBuku.push(newBook);
            displayBooks();
            addBookForm.style.display = 'none';
            newBookForm.reset();
            alert('Buku berhasil ditambahkan!');
        });
    }
}

// Tracking functionality
function initTracking() {
    const trackingForm = document.getElementById('trackingForm');
    const trackingResult = document.getElementById('trackingResult');
    
    if (trackingForm) {
        trackingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const doNumber = document.getElementById('doNumber').value;
            const trackingData = dataTracking[doNumber];
            
            if (trackingData) {
                // Update tracking info
                document.getElementById('infoDoNumber').textContent = trackingData.nomorDO;
                document.getElementById('infoNama').textContent = trackingData.nama;
                document.getElementById('infoEkspedisi').textContent = trackingData.ekspedisi;
                document.getElementById('infoTanggal').textContent = trackingData.tanggalKirim;
                document.getElementById('infoPaket').textContent = trackingData.paket;
                document.getElementById('infoTotal').textContent = trackingData.total;
                
                // Update status
                const statusText = document.getElementById('statusText');
                const statusProgress = document.getElementById('statusProgress');
                
                let progressWidth = '0%';
                let statusColor = '#e74c3c';
                
                if (trackingData.status === 'Dikirim') {
                    progressWidth = '50%';
                    statusColor = '#f39c12';
                } else if (trackingData.status === 'Dalam Perjalanan') {
                    progressWidth = '75%';
                    statusColor = '#3498db';
                } else if (trackingData.status === 'Selesai') {
                    progressWidth = '100%';
                    statusColor = '#27ae60';
                }
                
                statusProgress.style.width = progressWidth;
                statusProgress.style.backgroundColor = statusColor;
                statusText.textContent = `Status: ${trackingData.status}`;
                statusText.style.color = statusColor;
                
                // Update timeline
                const timeline = document.getElementById('timeline');
                timeline.innerHTML = '';
                
                trackingData.perjalanan.forEach((item, index) => {
                    const timelineItem = document.createElement('div');
                    timelineItem.className = 'timeline-item';
                    timelineItem.innerHTML = `
                        <div class="timeline-time">${item.waktu}</div>
                        <div class="timeline-desc">${item.keterangan}</div>
                    `;
                    timeline.appendChild(timelineItem);
                });
                
                trackingResult.style.display = 'block';
            } else {
                alert('Nomor DO tidak ditemukan!');
            }
        });
    }
}

// Checkout functionality
function initCheckout() {
    const orderItems = document.getElementById('orderItems');
    const confirmOrderBtn = document.getElementById('confirmOrderBtn');
    
    // Sample order items
    if (orderItems) {
        const sampleItems = [
            { name: 'Pengantar Ilmu Komunikasi', price: 180000, qty: 1 },
            { name: 'Manajemen Keuangan', price: 220000, qty: 1 }
        ];
        
        let subtotal = 0;
        
        sampleItems.forEach(item => {
            const itemTotal = item.price * item.qty;
            subtotal += itemTotal;
            
            const orderItem = document.createElement('div');
            orderItem.className = 'order-item';
            orderItem.innerHTML = `
                <span>${item.name} (${item.qty}x)</span>
                <span>Rp ${itemTotal.toLocaleString('id-ID')}</span>
            `;
            orderItems.appendChild(orderItem);
        });
        
        const shipping = 15000;
        const grandTotal = subtotal + shipping;
        
        document.getElementById('subtotal').textContent = `Rp ${subtotal.toLocaleString('id-ID')}`;
        document.getElementById('shipping').textContent = `Rp ${shipping.toLocaleString('id-ID')}`;
        document.getElementById('grandTotal').textContent = `Rp ${grandTotal.toLocaleString('id-ID')}`;
    }
    
    if (confirmOrderBtn) {
        confirmOrderBtn.addEventListener('click', function() {
            const customerForm = document.getElementById('customerForm');
            const paymentForm = document.getElementById('paymentForm');
            
            if (customerForm.checkValidity() && paymentForm.checkValidity()) {
                alert('Pesanan berhasil dikonfirmasi! Terima kasih telah berbelanja di BookStore.');
                window.location.href = 'dashboard.html';
            } else {
                alert('Harap lengkapi semua informasi yang diperlukan.');
            }
        });
    }
}

// History Transaksi functionality
function showHistoryModal() {
    const modal = document.getElementById('historyModal');
    if (modal) {
        modal.style.display = 'block';
        displayTransactions();
        initHistoryFilters();
    }
}

function displayTransactions(transactions = dataHistoryTransaksi) {
    const transactionsList = document.getElementById('transactionsList');
    if (!transactionsList) return;

    transactionsList.innerHTML = '';

    if (transactions.length === 0) {
        transactionsList.innerHTML = `
            <div class="no-data">
                <p>Tidak ada transaksi yang ditemukan</p>
            </div>
        `;
        return;
    }

    transactions.forEach(transaction => {
        const transactionElement = document.createElement('div');
        transactionElement.className = 'transaction-card';
        
        // Format status dengan class yang sesuai
        let statusClass = '';
        let statusText = '';
        switch(transaction.status) {
            case 'selesai':
                statusClass = 'status-completed';
                statusText = 'Selesai';
                break;
            case 'diproses':
                statusClass = 'status-processing';
                statusText = 'Diproses';
                break;
            case 'dikirim':
                statusClass = 'status-shipped';
                statusText = 'Dikirim';
                break;
            case 'dibatalkan':
                statusClass = 'status-cancelled';
                statusText = 'Dibatalkan';
                break;
        }

        // Format items list
        const itemsList = transaction.items.map(item => 
            `${item.nama} (${item.qty}x)`
        ).join(', ');

        transactionElement.innerHTML = `
            <div class="transaction-header">
                <div class="transaction-info">
                    <h4>Transaksi #${transaction.id}</h4>
                    <span class="transaction-date">${new Date(transaction.tanggal).toLocaleDateString('id-ID')}</span>
                </div>
                <div class="transaction-status ${statusClass}">
                    ${statusText}
                </div>
            </div>
            <div class="transaction-details">
                <div class="detail-row">
                    <label>Customer:</label>
                    <span>${transaction.customer}</span>
                </div>
                <div class="detail-row">
                    <label>Items:</label>
                    <span>${itemsList}</span>
                </div>
                <div class="detail-row">
                    <label>Total:</label>
                    <span class="transaction-total">Rp ${transaction.total.toLocaleString('id-ID')}</span>
                </div>
            </div>
            <div class="transaction-footer">
                <div class="transaction-actions">
                    ${transaction.nomorDO ? `
                    <button class="btn btn-primary btn-sm" onclick="trackOrder('${transaction.nomorDO}')">
                        Lacak
                    </button>
                    ` : ''}
                    <button class="btn btn-secondary btn-sm" onclick="viewTransactionDetail('${transaction.id}')">
                        Detail
                    </button>
                </div>
            </div>
        `;
        
        transactionsList.appendChild(transactionElement);
    });
}

function initHistoryFilters() {
    const filterStatus = document.getElementById('filterStatus');
    const filterMonth = document.getElementById('filterMonth');
    const resetFilter = document.getElementById('resetFilter');

    function applyFilters() {
        let filteredTransactions = [...dataHistoryTransaksi];
        
        // Filter by status
        const statusFilter = filterStatus.value;
        if (statusFilter) {
            filteredTransactions = filteredTransactions.filter(transaction => 
                transaction.status === statusFilter
            );
        }
        
        // Filter by month
        const monthFilter = filterMonth.value;
        if (monthFilter) {
            filteredTransactions = filteredTransactions.filter(transaction => {
                const transactionDate = new Date(transaction.tanggal);
                const transactionMonth = transactionDate.getFullYear() + '-' + 
                    String(transactionDate.getMonth() + 1).padStart(2, '0');
                return transactionMonth === monthFilter;
            });
        }
        
        displayTransactions(filteredTransactions);
    }

    // Event listeners for filters
    if (filterStatus) {
        filterStatus.addEventListener('change', applyFilters);
    }
    
    if (filterMonth) {
        filterMonth.addEventListener('change', applyFilters);
    }
    
    if (resetFilter) {
        resetFilter.addEventListener('click', function() {
            if (filterStatus) filterStatus.value = '';
            if (filterMonth) filterMonth.value = '';
            displayTransactions();
        });
    }
}

// Track order function
function trackOrder(doNumber) {
    // Tutup modal history dulu
    const modal = document.getElementById('historyModal');
    if (modal) modal.style.display = 'none';
    
    // Redirect ke tracking page dengan parameter DO
    window.location.href = `tracking.html?do=${doNumber}`;
}

// View transaction detail function
function viewTransactionDetail(transactionId) {
    const transaction = dataHistoryTransaksi.find(t => t.id === transactionId);
    if (transaction) {
        let detailHTML = `
            <div style="padding: 1rem;">
                <h3 style="margin-bottom: 1rem; color: #2c3e50;">Detail Transaksi #${transaction.id}</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem;">
                    <div>
                        <strong>Tanggal:</strong><br>
                        ${new Date(transaction.tanggal).toLocaleDateString('id-ID', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                        })}
                    </div>
                    <div>
                        <strong>Status:</strong><br>
                        <span style="color: ${
                            transaction.status === 'selesai' ? '#27ae60' :
                            transaction.status === 'diproses' ? '#f39c12' :
                            transaction.status === 'dikirim' ? '#3498db' : '#e74c3c'
                        }">${transaction.status.toUpperCase()}</span>
                    </div>
                    <div>
                        <strong>Customer:</strong><br>
                        ${transaction.customer}<br>
                        <small>${transaction.email}</small>
                    </div>
                    <div>
                        <strong>Metode Bayar:</strong><br>
                        ${transaction.metodePembayaran}
                    </div>
                </div>
                <div style="margin-bottom: 1.5rem;">
                    <strong>Items:</strong>
                    <table style="width: 100%; border-collapse: collapse; margin-top: 0.5rem;">
                        <thead>
                            <tr style="background: #f8f9fa;">
                                <th style="padding: 8px; text-align: left; border-bottom: 1px solid #ddd;">Nama Item</th>
                                <th style="padding: 8px; text-align: center; border-bottom: 1px solid #ddd;">Qty</th>
                                <th style="padding: 8px; text-align: right; border-bottom: 1px solid #ddd;">Harga</th>
                                <th style="padding: 8px; text-align: right; border-bottom: 1px solid #ddd;">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
        `;
        
        transaction.items.forEach(item => {
            detailHTML += `
                <tr>
                    <td style="padding: 8px; border-bottom: 1px solid #eee;">${item.nama}</td>
                    <td style="padding: 8px; text-align: center; border-bottom: 1px solid #eee;">${item.qty}</td>
                    <td style="padding: 8px; text-align: right; border-bottom: 1px solid #eee;">Rp ${item.harga.toLocaleString('id-ID')}</td>
                    <td style="padding: 8px; text-align: right; border-bottom: 1px solid #eee;">Rp ${(item.harga * item.qty).toLocaleString('id-ID')}</td>
                </tr>
            `;
        });
        
        detailHTML += `
                        </tbody>
                        <tfoot>
                            <tr style="background: #f8f9fa;">
                                <td colspan="3" style="padding: 8px; text-align: right; font-weight: bold;">Total:</td>
                                <td style="padding: 8px; text-align: right; font-weight: bold; color: #e74c3c;">Rp ${transaction.total.toLocaleString('id-ID')}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
        `;
        
        if (transaction.nomorDO) {
            detailHTML += `
                <div style="text-align: center;">
                    <button onclick="trackOrder('${transaction.nomorDO}')" class="btn btn-primary">
                        Lacak Pengiriman (DO: ${transaction.nomorDO})
                    </button>
                </div>
            `;
        }
        
        detailHTML += `</div>`;
        
        // Buat modal untuk detail
        const detailModal = document.createElement('div');
        detailModal.className = 'modal';
        detailModal.style.display = 'block';
        detailModal.innerHTML = `
            <div class="modal-content" style="max-width: 700px; max-height: 80vh; overflow-y: auto;">
                <span class="close" onclick="this.parentElement.parentElement.style.display='none'">&times;</span>
                ${detailHTML}
            </div>
        `;
        
        document.body.appendChild(detailModal);
        
        // Close modal when clicking outside
        detailModal.addEventListener('click', function(e) {
            if (e.target === detailModal) {
                detailModal.style.display = 'none';
            }
        });
    }
}

// Auto-fill DO number from URL parameters
function initDOFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const doNumber = urlParams.get('do');
    
    if (doNumber && document.getElementById('doNumber')) {
        document.getElementById('doNumber').value = doNumber;
        
        // Trigger search automatically
        setTimeout(() => {
            const trackingForm = document.getElementById('trackingForm');
            if (trackingForm) {
                trackingForm.dispatchEvent(new Event('submit'));
            }
        }, 500);
    }
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    showGreeting();
    initModals();
    initLogin();
    displayBooks();
    initAddBook();
    initTracking();
    initCheckout();
    initDOFromURL();
    
    // Auto-update time every minute
    setInterval(showGreeting, 60000);
});