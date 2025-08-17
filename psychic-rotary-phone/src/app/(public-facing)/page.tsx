'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import Link from 'next/link';
import DOMPurify from 'dompurify';

interface Event {
  maSuKien: number;
  tenSuKien: string;
  moTa: string;
  anhSuKien: string;
  diaDiem: string;
  phiThamGia: number;
  ngayBatDau: string;
  ngayKetThuc: string;
}
//chatbot//
interface Message {
  text: string;
  sender: 'user' | 'bot';
  time: string;
}
//chatbot//
const faqs = [
  {
    id: 'collapseOne',
    headingId: 'headingOne',
    question: 'Sự kiện có yêu cầu đăng ký trước không?',
    answer: 'Thông thường, các sự kiện sẽ yêu cầu đăng ký trước để đảm bảo chỗ ngồi và chuẩn bị tài liệu cần thiết cho người tham dự.',
  },
  {
    id: 'collapseTwo',
    headingId: 'headingTwo',
    question: 'Tôi có thể hủy đăng ký sự kiện nếu không tham gia được không?',
    answer: 'Bạn nên kiểm tra chính sách hủy đăng ký của sự kiện. Nhiều sự kiện cho phép hủy miễn phí trong một khoảng thời gian nhất định trước ngày diễn ra.',
  },
  {
    id: 'collapseThree',
    headingId: 'headingThree',
    question: 'Tôi có nhận được chứng nhận khi tham dự sự kiện không?',
    answer: 'Một số sự kiện (đặc biệt là hội thảo, khóa đào tạo) sẽ cấp chứng nhận tham dự, hãy hỏi rõ khi đăng ký.',
  },
  {
    id: 'collapse_4',
    headingId: 'heading_4',
    question: 'Tham dự sự kiện có mất phí không?',
    answer: 'Tùy vào loại sự kiện. Có sự kiện hoàn toàn miễn phí, nhưng cũng có những sự kiện yêu cầu mua vé hoặc đóng phí đăng ký.',
  },
];

export default function HomePage() {

  const [events, setEvents] = useState<Event[]>([]);
  //chatbot//
 
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [conversationId] = useState(Date.now().toString());
  const [loading, setLoading] = useState(false);
  const API_URL = 'https://quanhhth492005.app.n8n.cloud/webhook/ef8fac46-1be8-4bae-b59d-768bb490aa7b';
  //chatbot//
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch('http://localhost:5555/api/sukien/get/all?size=3');
        const data = await response.json();
        setEvents(data.content || []);
      } catch (error) {
        console.error('Error fetching featured events:', error);
      }
    };

    fetchEvents();
  }, []);

  const formatDate = (isoDate: string) => {
    const date = new Date(isoDate);
    return date.toLocaleString('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const [openId, setOpenId] = useState('collapseOne'); // default opened item

  const toggleCollapse = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };
//chatbot//
const sendChatMessage = async () => {
  if (!chatInput.trim()) return;

  const newMessages: Message[] = [
    ...chatMessages,
    { text: chatInput, sender: 'user', time: new Date().toLocaleTimeString('vi-VN') },
  ];
  setChatMessages(newMessages);
  setChatInput('');
  setLoading(true);

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: chatInput,
        conversation_id: conversationId,
        userId: 'd84e7124-ae3c-4846-aa7f-d4f766622bca',
      }),
      signal: AbortSignal.timeout(15000),
    });

    const data = await response.json();

    const reply =
      (Array.isArray(data) && data[0]?.output) ||
      data.output ||
      data.message ||
      data.text ||
      'Không có phản hồi từ trợ lý.';

    setChatMessages([
      ...newMessages,
      { text: reply, sender: 'bot', time: new Date().toLocaleTimeString('vi-VN') },
    ]);
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Lỗi không xác định';
    setChatMessages([
      ...newMessages,
      {
        text: `Lỗi: ${errorMessage}. Vui lòng thử lại!`,
        sender: 'bot',
        time: new Date().toLocaleTimeString('vi-VN'),
      },
    ]);
  } finally {
    setLoading(false);
  }
};


  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !loading) {
      sendChatMessage();
    }
  };
  //chatbot//
  return (
    <>

      {/* Hero Slider Section */}
      <section className="slider-container">
        <div className="hero-slider-section">
        <Swiper
  modules={[Autoplay, EffectFade]}
  autoplay={{
    delay: 3000,
    disableOnInteraction: false,
  }}
  loop={true}
  effect="fade"
  fadeEffect={{ crossFade: true }}
  className="hero-slider-active swiper-container"
  style={{ minHeight: '400px' }}
>
  <SwiperSlide>
    <div className="hero-single-slider-item">
      <div className="hero-slider-bg">
        <img
          src="/img/1-van-lang-17030396662872128757935.jpg"
          alt="Slide 1"
          width={1200}
          height={600}
        />
      </div>
      <div className="hero-slider-wrapper">
        <div className="container">
          <div className="row">
            <div className="col-auto">
              <div className="hero-slider-content">
                <Link href="/sukien" className="cta-button">Tham gia ngay</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SwiperSlide>

  <SwiperSlide>
    <div className="hero-single-slider-item">
      <div className="hero-slider-bg">
        <img
          src="/img/nghien-cuu-khoa-hoc-sinh-vien-truong-dai-hoc-cmc-19.jpg"
          alt="Slide 2"
          width={1200}
          height={600}
        />
      </div>
      <div className="hero-slider-wrapper">
        <div className="container">
          <div className="row">
            <div className="col-auto">
              <div className="hero-slider-content">
                <Link href="/sukien" className="cta-button">Tham gia ngay</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SwiperSlide>
</Swiper>

        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Tại sao chọn chúng tôi?</h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">
                <Image src="/img/banners/su_kien_phong_phu.png" alt="Đa dạng" width={80} height={80} />
              </div>
              <h3>SỰ KIỆN ĐA DẠNG</h3>
              <p>Chúng tôi tổ chức nhiều loại sự kiện khác nhau như hội thảo, workshop, networking, triển lãm với nội dung phong phú, phù hợp với nhiều lĩnh vực.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <Image src="/img/banners/service-promo-7.png" alt="An toàn" width={80} height={80} />
              </div>
              <h3>ĐĂNG KÝ AN TOÀN</h3>
              <p>Hệ thống đăng ký sự kiện bảo mật, thanh toán trực tuyến an toàn, xác nhận nhanh chóng qua email hoặc SMS.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <Image src="/img/banners/thoi_gian_linh_hoat.png" alt="Thời gian" width={80} height={80} />
              </div>
              <h3>THỜI GIAN LINH HOẠT</h3>
              <p>Lịch trình được thiết kế linh hoạt, phù hợp với các khung giờ trong tuần, đảm bảo thuận tiện cho người tham dự.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <Image src="/img/banners/service-promo-4.png" alt="Quà tặng" width={80} height={80} />
              </div>
              <h3>QUÀ TẶNG HẤP DẪN</h3>
              <p>Người tham dự nhận được voucher, tài liệu chuyên môn và các phần quà lưu niệm độc quyền từ ban tổ chức.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Speaker Section */}
      <div className="team-wrapper">
        <h3 className="section-title">MỘT SỐ DIỄN GIẢ ĐÁNG CHÚ Ý</h3>
        <div className="team-row">
          {[
            { name: 'Tim Cook', title: 'CEO của Apple - Lãnh đạo công nghệ toàn cầu', img: '/img/timcook.jpg' },
            { name: 'Elon Musk', title: 'CEO Tesla & SpaceX - Tầm nhìn công nghệ tương lai', img: '/img/USAFA_Hosts_Elon_Musk.jpg' },
            { name: 'Putin', title: 'Tổng thống Nga - Ảnh hưởng địa chính trị toàn cầu', img: '/img/putin.jpg' },
            { name: 'Sơn Tùng M-TP', title: 'Ca sĩ & Nhà sáng tạo âm nhạc', img: '/img/MTP.jpg' }
          ].map((speaker, i) => (
            <div className="team-single" key={i}>
              <div className="team-img">
                <Image src={speaker.img} alt={speaker.name} width={300} height={300} />
              </div>
              <h6 className="team-name">{speaker.name}</h6>
              <span className="team-title">{speaker.title}</span>
              <ul className="team-social">
                {/* {[...Array(5)].map((_, j) => (
                  <li key={j}><a href="#"><i className="ion-social-facebook"></i></a></li>
                ))} */}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Events Placeholder */}
      <div className="event-section">
      <div className="featured-events">
        <h2>Sự kiện nổi bật</h2>
      </div>
      <div className="event-grid" id="featured-events-container">
        {events.map((event) => (
          <div className="event-card" key={event.maSuKien}>
            <div className="event-image">
            <img id="event-img" src={event.anhSuKien === null ? 
              'https://cdn5.vectorstock.com/i/1000x1000/74/69/upcoming-events-neon-sign-on-brick-wall-background-vector-37057469.jpg' : 
              `http://localhost:5555/api/sukien/get/img/${event.anhSuKien}`} alt="Ảnh sự kiện" />
            </div>
            <div className="event-info">
              <div className="event-meta">
                <span className="event-date-start">
                  <i className="fas fa-calendar-alt"></i> Bắt đầu: {formatDate(event.ngayBatDau)}
                </span>
                <span className="event-date-end">
                  <i className="fas fa-calendar-check"></i> Kết thúc: {formatDate(event.ngayKetThuc)}
                </span>
              </div>
              <h3 className="event-title">{DOMPurify.sanitize(event.tenSuKien)}</h3>
              <p className="event-location">
                <i className="fas fa-map-marker-alt"></i> {DOMPurify.sanitize(event.diaDiem)}
              </p>
              <div className="event-footer">
                <span className="event-price">{event.phiThamGia.toLocaleString()}₫</span>
                <Link href={`/sukien/${event.maSuKien}`} className="btn-detail">Xem chi tiết</Link>
                <Link href={`/sukien/${event.maSuKien}`} className="btn-register">Đăng ký</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

      {/* FAQ Section Placeholder */}
      <div className="faq_area">
      <div className="container">
        <div className="row">
          <div className="col-xl-12">
            <div className="serction_title_large mb-95">
              <h3>Frequently Ask</h3>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-xl-12">
            <div id="accordion">
              {faqs.map((faq) => (
                <div className="card" key={faq.id}>
                  <div className="card-header" id={faq.headingId}>
                    <h5 className="mb-0">
                      <button
                        className={`btn btn-link ${openId === faq.id ? '' : 'collapsed'}`}
                        onClick={() => toggleCollapse(faq.id)}
                        aria-expanded={openId === faq.id}
                        aria-controls={faq.id}
                      >
                        <img src="/img/banners/info.png" alt="" /> {faq.question}
                      </button>
                    </h5>
                  </div>
                  <div
                    id={faq.id}
                    className={`collapse ${openId === faq.id ? 'show' : ''}`}
                    aria-labelledby={faq.headingId}
                    data-parent="#accordion"
                  >
                    <div className="card-body">{faq.answer}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* CHATBOT FLOATING COMPONENT */}
      <div className="chatbot-container">
        <button className="chatbot-toggle" onClick={() => setShowChat(!showChat)}>
          <Image src="/img/banners/chat-icon.png" alt="Chat" width={50} height={50} />
        </button>
        {showChat && (
          <div className="chatbot-window">
            <div className="chatbot-header">
              <h4>Trợ lý sự kiện</h4>
              <button className="chatbot-close" onClick={() => setShowChat(false)}>×</button>
            </div>
            <div className="chatbot-messages">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`chatbot-message ${msg.sender === 'user' ? 'user' : 'bot'}`}
                >
                  <p>{msg.text}</p>
                  <span className="chatbot-timestamp">{msg.time}</span>
                </div>
              ))}
              {loading && (
                <div className="chatbot-message bot">
                  <p>Đang xử lý...</p>
                </div>
              )}
            </div>
            <div className="chatbot-input">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Nhập nội dung..."
                disabled={loading}
              />
              <button onClick={sendChatMessage} disabled={loading}>Gửi</button>
            </div>
          </div>
        )}
      </div>

      {/* STYLE JSX CHATBOT */}
      <style jsx>{`
  .chatbot-container {
    position: fixed;
    bottom: 24px;
    right: 24px;
    z-index: 1000;
    font-family: 'Segoe UI', sans-serif;
  }

  .chatbot-toggle {
    background: linear-gradient(135deg, #4a90e2, #357ABD);
    border: none;
    border-radius: 50%;
    width: 64px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 26px;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
    transition: all 0.3s ease;
  }

  .chatbot-toggle:hover {
    transform: scale(1.05);
    background: linear-gradient(135deg, #3f7fd1, #2f65aa);
  }

  .chatbot-window {
    width: 360px;
    height: 540px;
    background: #fff;
    border-radius: 18px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
    display: flex;
    flex-direction: column;
    margin-top: 12px;
    overflow: hidden;
  }

  .chatbot-header {
    background: linear-gradient(to right, #4a90e2, #357ABD);
    color: white;
    padding: 14px 16px;
    font-size: 18px;
    font-weight: 600;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .chatbot-close {
    background: none;
    border: none;
    color: white;
    font-size: 22px;
    cursor: pointer;
    transition: opacity 0.2s;
  }

  .chatbot-close:hover {
    opacity: 0.7;
  }

  .chatbot-messages {
    flex: 1;
    padding: 16px;
    overflow-y: auto;
    background: #f3f6f9;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .chatbot-message {
    padding: 10px 14px;
    border-radius: 14px;
    max-width: 80%;
    word-break: break-word;
    position: relative;
    font-size: 14.5px;
    line-height: 1.4;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
  }

.chatbot-message.user {
  background: #e1f5fe;
  color: #0d47a1;
  margin-left: auto;
  border-top-right-radius: 0;
  word-break: break-word; /* ✅ Giúp xuống dòng đúng */
  white-space: pre-wrap;  /* ✅ Giúp giữ xuống dòng đúng */
  text-align: left;       /* ✅ Đảm bảo canh lề trái cho dòng đầu và các dòng tiếp theo */
}

  .chatbot-message.bot {
    background: #fff3e0;
    color: #6d4c41;
    margin-right: auto;
    border-top-left-radius: 0;
  }

  .chatbot-timestamp {
    font-size: 11px;
    color: #999;
    margin-top: 4px;
    text-align: right;
  }

  .chatbot-input {
    display: flex;
    padding: 14px;
    border-top: 1px solid #e0e0e0;
    background: #fafafa;
  }

  .chatbot-input input {
    flex: 1;
    padding: 10px 14px;
    border: 1px solid #ccc;
    border-radius: 14px;
    font-size: 14px;
    outline: none;
    transition: border 0.2s;
  }

  .chatbot-input input:focus {
    border-color: #4a90e2;
  }

  .chatbot-input input:disabled {
    background: #f0f0f0;
    cursor: not-allowed;
  }

  .chatbot-input button {
    margin-left: 10px;
    padding: 10px 18px;
    background: #4a90e2;
    color: white;
    border: none;
    border-radius: 14px;
    font-weight: 500;
    font-size: 14px;
    cursor: pointer;
    transition: background 0.2s ease-in-out;
  }

  .chatbot-input button:disabled {
    background: #9e9e9e;
    cursor: not-allowed;
  }

  .chatbot-input button:hover:not(:disabled) {
    background: #357ABD;
  }
`}</style>

    </>

  );
}
