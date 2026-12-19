const tg = window.Telegram?.WebApp;
if (tg) {
    tg.ready();
    tg.expand();
}

const services = [
    { id: 'admin', icon: 'fas fa-user-tie', title: 'استخدام ادمین', desc: 'استخدام ادمین حرفه‌ای برای مدیریت شبکه‌های اجتماعی، وب‌سایت و پاسخگویی به مشتریان.', info: 'تیم آی‌تک با سال‌ها تجربه در مدیریت پلتفرم‌های دیجیتال، بهترین ادمین‌ها را برای کسب و کار شما گلچین می‌کند. ادمین‌های ما دوره‌دیده، خلاق و منظم هستند.', price: 500000 },
    { id: 'tech-consult', icon: 'fas fa-laptop-code', title: 'مشاوره تکنولوژی', desc: 'مشاوره تخصصی در زمینه موبایل، کامپیوتر، اینترنت و انتخاب بهترین سخت‌افزار و نرم‌افزار.', info: 'آیا در انتخاب تجهیزات دیجیتال خود مردد هستید؟ کارشناسان ما با بررسی بودجه و نیاز شما، بهترین راهکار را ارائه می‌دهند.', price: 150000 },
    { id: 'cyber-security', icon: 'fas fa-shield-halved', title: 'هک و امنیت', desc: 'بررسی حفره‌های امنیتی، تست نفوذ و افزایش امنیت پلتفرم‌های آنلاین شما.', info: 'امنیت اطلاعات شما اولویت ماست. ما سایت و اپلیکیشن شما را از نظر امنیتی ممیزی کرده و راهکارهای مقابله با حملات را پیاده‌سازی می‌کنیم.', price: 1000000 },
    { id: 'ai-automation', icon: 'fas fa-robot', title: 'هوش مصنوعی', desc: 'پیاده‌سازی هوش مصنوعی و خودکارسازی فرآیندهای تکراری در کسب و کار شما.', info: 'با استفاده از ابزارهای مدرن AI، سرعت و دقت فرآیندهای کاری خود را چندین برابر کنید.', price: 800000 },
    { id: 'web-design', icon: 'fas fa-globe', title: 'طراحی وب‌سایت', desc: 'طراحی سایت‌های مدرن، واکنش‌گرا و سریع با استفاده از آخرین متدولوژی‌های روز.', info: 'از وب‌سایت‌های شخصی تا فروشگاه‌های پیچیده، ما ویترین آنلاین شما را با بالاترین کیفیت می‌سازیم.', price: 2000000 },
    { id: 'bot-design', icon: 'fas fa-paper-plane', title: 'طراحی ربات تلگرام', desc: 'ساخت ربات‌های پیشرفته تلگرام برای اتوماسیون، خدمات مشتریان و فروشگاه‌های تلگرامی.', info: 'ربات تلگرام یک ابزار قدرتمند برای تعامل با کاربران است. ما ربات‌های اختصاصی شما را با پایداری بالا طراحی می‌کنیم.', price: 1200000 },
    { id: 'coding-project', icon: 'fas fa-code', title: 'برنامه‌نویسی و پروژه', desc: 'انجام پروژه‌های برنامه‌نویسی به زبان‌های مختلف و توسعه نرم‌افزارهای سفارشی.', info: 'پروژه‌های دانشجویی یا تجاری خود را به تیم متخصص ما بسپارید تا با مستندات کامل تحویل بگیرید.', price: 1000000 },
    { id: 'remote-support', icon: 'fas fa-tools', title: 'عیب‌یابی از راه دور', desc: 'حل مشکلات نرم‌افزاری و تنظیمات سیستم شما به صورت ریموت و سریع.', info: 'نیازی به مراجعه حضوری نیست. کارشناسان ما با دسترسی امن، مشکلات سیستم شما را در کمترین زمان حل می‌کنند.', price: 200000 }
];

const appleIds = [
    { type: 'exclusive', title: 'Apple ID اختصاصی', price: 1500000, features: ['استفاده از ایمیل شخصی شما', 'بدون محدودیت', 'امنیت ۱۰۰٪', 'پشتیبانی دائمی'] },
    { type: 'normal', title: 'Apple ID عادی', price: 300000, features: ['تحویل فوری', 'ایمیل معتبر خارجی', 'سوالات امنیتی اختصاصی', 'قیمت اقتصادی'] }
];

document.addEventListener('DOMContentLoaded', () => {
    renderServices();
    renderAppleIds();
    updateFinalAmount();
});

function renderServices() {
    const grid = document.getElementById('servicesGrid');
    grid.innerHTML = services.map(s => `
        <div class="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
            <div class="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6 text-2xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <i class="${s.icon}"></i>
            </div>
            <h3 class="text-xl font-bold mb-3">${s.title}</h3>
            <p class="text-gray-500 text-sm mb-6 leading-relaxed">${s.desc}</p>
            <div class="flex items-center justify-between mt-auto">
                <button onclick="openServiceModal('${s.id}')" class="text-indigo-600 font-semibold text-sm hover:underline flex items-center gap-1">
                    <i class="fas fa-info-circle"></i> راهنمای کاربری
                </button>
                <button onclick="openOrderModal('${s.id}')" class="p-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function renderAppleIds() {
    const grid = document.getElementById('appleGrid');
    grid.innerHTML = appleIds.map(a => `
        <div class="bg-white p-8 rounded-2xl shadow-lg border-2 ${a.type === 'exclusive' ? 'border-indigo-500 shadow-indigo-100' : 'border-gray-100'} relative overflow-hidden">
            ${a.type === 'exclusive' ? '<div class="absolute top-0 right-0 bg-indigo-500 text-white px-4 py-1 text-xs font-bold rounded-bl-lg">پیشنهادی</div>' : ''}
            <h3 class="text-2xl font-bold mb-2">${a.title}</h3>
            <div class="text-3xl font-black text-indigo-600 mb-6">${a.price.toLocaleString()} <span class="text-sm font-normal text-gray-500">تومان</span></div>
            <ul class="space-y-3 mb-8">
                ${a.features.map(f => `<li class="flex items-center gap-2 text-sm text-gray-600"><i class="fas fa-check text-indigo-500"></i> ${f}</li>`).join('')}
            </ul>
            <button onclick="buyAppleId('${a.type}')" class="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
                خرید آنلاین
            </button>
        </div>
    `).join('');
}

// Modals Logic
function openServiceModal(id) {
    const s = services.find(x => x.id === id);
    document.getElementById('modalServiceTitle').innerText = s.title;
    document.getElementById('modalServiceBody').innerHTML = `
        <div class="bg-indigo-50 p-4 rounded-xl mb-4"><p class="text-indigo-900 font-medium">${s.info}</p></div>
        <div class="space-y-3">
            <h4 class="font-bold text-gray-900">چرا آی‌تک؟</h4>
            <p class="text-sm">ما در آی‌تک با استفاده از متخصصین مجرب و متعهد، خدماتی با کیفیت بالا و پشتیبانی دائمی ارائه می‌دهیم.</p>
            <h4 class="font-bold text-gray-900">نحوه ثبت سفارش:</h4>
            <p class="text-sm text-gray-600">پس از کلیک بر روی ثبت سفارش، مشخصات خود را وارد کرده و مبلغ بیعانه را پرداخت کنید. کارشناسان ما بلافاصله با شما تماس خواهند گرفت.</p>
        </div>
    `;
    const m = document.getElementById('serviceModals');
    const content = document.getElementById('serviceModalContent');
    const backdrop = document.getElementById('serviceModalBackdrop');
    m.classList.remove('hidden');
    setTimeout(() => {
        backdrop.classList.replace('opacity-0', 'opacity-100');
        content.classList.replace('scale-95', 'scale-100');
        content.classList.replace('opacity-0', 'opacity-100');
    }, 10);
}

function closeServiceModal() {
    const content = document.getElementById('serviceModalContent');
    const backdrop = document.getElementById('serviceModalBackdrop');
    content.classList.replace('scale-100', 'scale-95');
    content.classList.replace('opacity-100', 'opacity-0');
    backdrop.classList.replace('opacity-100', 'opacity-0');
    setTimeout(() => document.getElementById('serviceModals').classList.add('hidden'), 300);
}

function openOrderModal(id) {
    const s = services.find(x => x.id === id);
    document.getElementById('orderServiceId').value = s.id;
    document.getElementById('orderServiceName').value = s.title;
    document.getElementById('orderBaseAmount').value = s.price;
    document.getElementById('orderDeposit').value = 100000;

    const select = document.getElementById('orderSubject');
    select.innerHTML = '<option value="">انتخاب موضوع</option>' + services.map(x => `<option value="${x.id}" ${x.id === id ? 'selected' : ''}>${x.title}</option>`).join('');

    updateFinalAmount();
    
    const m = document.getElementById('orderModal');
    const content = document.getElementById('orderModalContent');
    const backdrop = document.getElementById('orderModalBackdrop');
    m.classList.remove('hidden');
    setTimeout(() => {
        backdrop.classList.replace('opacity-0', 'opacity-100');
        content.classList.replace('scale-95', 'scale-100');
        content.classList.replace('opacity-0', 'opacity-100');
    }, 10);
}

function closeOrderModal() {
    const content = document.getElementById('orderModalContent');
    const backdrop = document.getElementById('orderModalBackdrop');
    content.classList.replace('scale-100', 'scale-95');
    content.classList.replace('opacity-100', 'opacity-0');
    backdrop.classList.replace('opacity-100', 'opacity-0');
    setTimeout(() => document.getElementById('orderModal').classList.add('hidden'), 300);
}

function toggleCoupon() {
    const c = document.getElementById('couponContent');
    const arrow = document.getElementById('couponArrow');
    c.classList.toggle('hidden');
    arrow.classList.toggle('rotate-180');
}

let appliedCoupon = null;

async function applyCoupon() {
    const code = document.getElementById('couponCode').value.trim();
    if (!code) return;
    
    document.getElementById('couponResult').innerText = 'در حال بررسی...';
    try {
        const res = await fetch(`/api/coupon?code=${code}`);
        const data = await res.json();
        if (data.success) {
            appliedCoupon = data.coupon;
            document.getElementById('couponResult').innerHTML = `<span class="text-green-600 font-bold">کد تخفیف اعمال شد! (${data.coupon.value} ${data.coupon.type === 'percent' ? 'درصد' : 'تومان'})</span>`;
            updateFinalAmount();
        } else {
            document.getElementById('couponResult').innerHTML = `<span class="text-red-500 font-bold">${data.message}</span>`;
        }
    } catch (e) {
        document.getElementById('couponResult').innerHTML = `<span class="text-red-500 font-bold">خطا در ارتباط با سرور</span>`;
    }
}

function updateFinalAmount() {
    let deposit = parseInt(document.getElementById('orderDeposit').value) || 0;
    if (deposit < 100000) deposit = 100000;
    
    let final = deposit;
    if (appliedCoupon) {
        if (appliedCoupon.type === 'percent') {
            final = deposit * (1 - appliedCoupon.value / 100);
        } else {
            final = deposit - appliedCoupon.value;
        }
    }
    if (final < 0) final = 0;
    document.getElementById('orderFinalAmount').innerText = Math.round(final).toLocaleString() + ' تومان';
}

document.getElementById('orderDeposit').addEventListener('input', updateFinalAmount);

document.getElementById('orderForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const oldText = btn.innerText;
    btn.innerText = 'در حال پردازش...';
    btn.disabled = true;

    const payload = {
        serviceId: document.getElementById('orderServiceId').value,
        phone: document.getElementById('orderPhone').value,
        username: document.getElementById('orderUsername').value,
        deposit: document.getElementById('orderDeposit').value,
        description: document.getElementById('orderDescription').value,
        coupon: appliedCoupon?.code,
        tgData: tg?.initData
    };

    try {
        const res = await fetch('/api/order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (data.success) {
            if (data.paymentUrl) {
                window.location.href = data.paymentUrl;
            } else {
                alert('سفارش شما با موفقیت ثبت شد.');
                closeOrderModal();
            }
        } else {
            alert(data.message || 'خطا در ثبت سفارش');
        }
    } catch (err) {
        alert('خطا در ارتباط با سرور');
    } finally {
        btn.innerText = oldText;
        btn.disabled = false;
    }
});

function buyAppleId(type) {
    const apple = appleIds.find(x => x.type === type);
    // Open a special modal or redirect for Apple ID purchase
    // For simplicity, we reuse order modal logic or direct to API
    openOrderModal('apple-' + type);
    document.getElementById('orderServiceName').value = 'خرید ' + apple.title;
    document.getElementById('orderDeposit').value = apple.price;
    document.getElementById('orderDeposit').disabled = true;
    updateFinalAmount();
}

function openProfileModal() {
    const m = document.getElementById('profileModal');
    const content = document.getElementById('profileModalContent');
    const backdrop = document.getElementById('profileModalBackdrop');
    
    // Load profile data from API
    fetchProfile();

    m.classList.remove('hidden');
    setTimeout(() => {
        backdrop.classList.replace('opacity-0', 'opacity-100');
        content.classList.replace('scale-95', 'scale-100');
        content.classList.replace('opacity-0', 'opacity-100');
    }, 10);
}

async function fetchProfile() {
    const container = document.getElementById('profileContent');
    container.innerHTML = '<div class="text-center py-8"><i class="fas fa-circle-notch fa-spin text-3xl text-indigo-600"></i></div>';
    
    try {
        const res = await fetch(`/api/user?tgData=${tg?.initData || ''}`);
        const data = await res.json();
        if (data.success) {
            container.innerHTML = `
                <div class="bg-indigo-50 p-4 rounded-xl flex items-center gap-4">
                    <div class="w-16 h-16 bg-white rounded-full flex items-center justify-center text-2xl shadow-sm text-indigo-600">
                        <i class="fas fa-user"></i>
                    </div>
                    <div>
                        <div class="font-bold">${data.user.first_name || 'کاربر گرامی'}</div>
                        <div class="text-sm text-gray-500">${data.user.phone || 'بدون شماره'}</div>
                    </div>
                </div>
                <div class="space-y-3 mt-6">
                    <h4 class="font-bold flex justify-between items-center">سفارش‌های من <span class="text-xs text-indigo-600">${data.orders.length} مورد</span></h4>
                    ${data.orders.length === 0 ? '<p class="text-sm text-gray-500 text-center py-4">هنوز سفارشی ثبت نکرده‌اید.</p>' : 
                        data.orders.map(o => `
                        <div class="border border-gray-100 p-3 rounded-lg flex justify-between items-center text-sm">
                            <div>
                                <div class="font-medium">${o.service}</div>
                                <div class="text-[10px] text-gray-400">${o.paid_at || 'نامعلوم'}</div>
                            </div>
                            <div class="font-bold text-indigo-600">${o.status === 'paid' ? 'پرداخت شده' : 'در انتظار'}</div>
                        </div>
                        `).join('')}
                </div>
            `;
        } else {
            container.innerHTML = `
                <div class="text-center py-8">
                    <p class="text-gray-600 mb-6">${data.message || 'برای مشاهده پروفایل باید ابتدا سفارش ثبت کنید.'}</p>
                    <button onclick="closeProfileModal()" class="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold">متوجه شدم</button>
                </div>
            `;
        }
    } catch (e) {
        container.innerHTML = '<p class="text-red-500 text-center">خطا در بارگذاری اطلاعات</p>';
    }
}

function closeProfileModal() {
    const content = document.getElementById('profileModalContent');
    const backdrop = document.getElementById('profileModalBackdrop');
    content.classList.replace('scale-100', 'scale-95');
    content.classList.replace('opacity-100', 'opacity-0');
    backdrop.classList.replace('opacity-100', 'opacity-0');
    setTimeout(() => document.getElementById('profileModal').classList.add('hidden'), 300);
}

function scrollToServices() {
    document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
}

function openTelegramMiniApp() {
    window.open('https://t.me/your_bot_username/app', '_blank');
}