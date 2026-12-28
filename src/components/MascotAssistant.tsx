import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { useThemeMode } from '../utils/themeMode';
import { X, Send, Volume2, HelpCircle } from 'lucide-react';

interface MascotMessage {
  id: string;
  sender: 'mascot' | 'user';
  text: string;
  time: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

const FAQ_CHIPS = [
  {
    q: 'Giao hoa trong bao lâu?',
    a: 'V&V Florielle giao hoa hỏa tốc chỉ từ 15 phút tại nội thành và 60 phút ngoại thành Hà Nội. Trước khi shipper giao đi, Florist luôn chụp ảnh gửi mẫu hoàn thiện thực tế qua Zalo cho bạn duyệt ưng ý 100% mới xuất phát bạn nhé! 💕'
  },
  {
    q: 'Khoảng cách ship & phí giao?',
    a: 'Tiệm xuất phát từ cửa hàng trung tâm. Bán kính dưới 3km đơn từ 400.000đ được Miễn Phí Vận Chuyển (Freeship). Từ 3 - 7km: 35k; 7 - 12km: 50k. Từ 20 - 50km có cảnh báo chất lượng hoa tươi. Trên 50km vui lòng liên hệ Hotline tiệm để được phục vụ chuyến xe chuyên dụng!'
  },
  {
    q: 'Chất lượng hoa tại tiệm thế nào?',
    a: 'V&V Florielle tuyển chọn hoa tươi loại 1 nhập mới mỗi sáng tại Hà Nội & hoa ngoại nhập khẩu, cùng các dòng hoa sáp thơm nghệ thuật lưu hương 3-5 năm và hoa lụa cao cấp tinh tế. Tiệm cam kết bảo hành đổi mới 100% trong 2H nếu hoa bị lỗi hoặc không đúng mẫu yêu cầu!'
  },
  {
    q: 'Cách cọc đơn qua VietQR?',
    a: 'Sau khi chọn hoa và bấm Đặt hàng, bạn chỉ cần quét mã VietQR tự động. Tiệm hỗ trợ cọc trước 50% hoặc thanh toán đủ 100%. Trợ lý AI và Florist sẽ đối soát biên lai tự động trong 2 phút và chuyển sang cắm hoa ngay nha!'
  },
  {
    q: 'Gửi hoa tặng hộ & Giấu tên?',
    a: 'Bạn chỉ cần tích chọn "Gửi hoa tặng hộ", sau đó chọn "Tặng bí mật (Ẩn danh)". Tiệm hoa sẽ giữ kín 100% danh tính của bạn, người nhận sẽ không biết ai gửi hoa mà chỉ nhận được bó hoa xinh cùng lời chúc ngọt ngào!'
  },
  {
    q: 'Đặc quyền Hội viên & Tích điểm?',
    a: 'Mỗi 10.000đ khi mua hoa bạn được tích lũy 1 điểm. Xác thực OTP sẽ mở khóa 100% giá trị điểm để đổi mã Freeship, nhận quà sinh nhật 100% Freeship và lưu sẵn tối đa 3 mẫu địa chỉ người nhận không cần OTP lại!'
  },
  {
    q: 'Địa chỉ tiệm hoa ở đâu?',
    a: 'Tiệm Hoa V&V Florielle mở cửa từ 07:30 đến 22:00 tất cả các ngày trong tuần tại 105 Doãn Kế Thiện, Phú Diễn, Hà Nội. Bạn có thể bấm mục Liên Hệ để nhắn Zalo hoặc gọi Hotline 0973.973.161 nhé!'
  }
];

const SHOWCASE_FAQ_CHIPS = [
  {
    q: 'Chất lượng hoa tại V&V Florielle thế nào?',
    a: 'V&V Florielle tuyển chọn hoa tươi loại 1 mỗi sáng tại Hà Nội, cùng các dòng hoa sáp thơm lưu hương bền lâu và hoa lụa tinh tế.'
  },
  {
    q: 'Hoa thiết kế theo yêu cầu?',
    a: 'V&V Florielle nhận tư vấn và phối hoa theo tone màu, dịp tặng và ngân sách riêng. Bạn có thể lưu mẫu yêu thích vào Bộ sưu tập hoặc nhắn Zalo để được tư vấn chi tiết nha! 🌸'
  },
  {
    q: 'Bộ sưu tập yêu thích dùng thế nào?',
    a: 'Bạn chỉ cần bấm nút "Bộ sưu tập" trên từng mẫu hoa để lưu lại trong Tài khoản của mình và xem lại bất cứ lúc nào.'
  },
  {
    q: 'Khu vực hỗ trợ ở đâu?',
    a: 'V&V Florielle hỗ trợ tư vấn mẫu hoa từ 07:30 đến 22:00 tất cả các ngày trong tuần tại 105 Doãn Kế Thiện, Phú Diễn, Hà Nội. Bạn có thể xem thông tin tại mục Liên Hệ nhé!'
  }
];

const MASCOT_TIPS = [
  'V&V Florielle rất vui được hỗ trợ bạn chọn hoa hôm nay.',
  'Hỗ trợ giao nhanh từ 15 phút nội thành và 60 phút ngoại thành Hà Nội.',
  'Tích đủ 100 điểm thưởng để đổi Voucher Freeship 100% phí vận chuyển.',
  'Florist luôn chụp ảnh thực tế gửi bạn duyệt qua Zalo trước khi giao.',
  'Tặng kèm thiệp chúc mừng viết tay và ruy băng lụa tinh tế.',
  'Cần tư vấn chọn hoa tươi, hoa sáp hay hoa lụa? Chạm vào mình nhé!'
];

const SHOWCASE_MASCOT_TIPS = [
  'V&V Florielle hân hạnh đồng hành cùng bạn.',
  'Khám phá bộ sưu tập hoa tươi loại 1, hoa sáp và hoa lụa cao cấp.',
  'Hỗ trợ tư vấn phối hoa theo tone màu, dịp tặng và ngân sách riêng.',
  'Nhấn "Bộ sưu tập" trên mẫu yêu thích để lưu lại xem bất cứ lúc nào.'
];

export const MascotAssistant: React.FC = () => {
  const {
    settings,
    testCuteVoice,
    setIsCartOpen,
    currentView,
    setCurrentView,
    setAuthModalMode,
    setIsAuthModalOpen,
    weatherState,
    featureFlags,
    isAdmin
  } = useStore();
  const isShowcaseMode = !featureFlags.canUseCart;
  const activeFaqs = isShowcaseMode ? SHOWCASE_FAQ_CHIPS : FAQ_CHIPS;
  const { themeMode, setThemeMode, cycleThemeMode } = useThemeMode();

  const [isOpen, setIsOpen] = useState(false);
  // On mobile screens (< 768px) or /hoi-vien (customer portal), do not auto-show speech bubble
  const [showBubble, setShowBubble] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : false
  );
  const [tipIndex, setTipIndex] = useState(0);

  // Dynamic Mascot Tips (Includes Real-time Weather Sync from Admin)
  const activeTips = useMemo(() => {
    const list = isShowcaseMode ? [...SHOWCASE_MASCOT_TIPS] : [...MASCOT_TIPS];
    if (!isShowcaseMode) {
      if (weatherState?.condition === 'rain') {
        list.unshift('Hà Nội đang mưa gió, đơn hoa luôn được bọc màng chống ướt kỹ càng trước khi giao bạn nhé.');
      } else if (weatherState?.condition === 'cold') {
        list.unshift('Trời Hà Nội đang trở lạnh, các bó hoa đều được bọc bảo vệ kỹ để giữ độ tươi nguyên bản.');
      } else if (weatherState?.condition === 'storm') {
        list.unshift('Thời tiết đang có giông gió, hoa luôn được vận chuyển an toàn bằng xe chuyên dụng.');
      }
    }
    return list;
  }, [weatherState?.condition, isShowcaseMode]);
  const [inputText, setInputText] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [messages, setMessages] = useState<MascotMessage[]>(() => [
    {
      id: 'msg-1',
      sender: 'mascot',
      text: !featureFlags.canUseCart
        ? 'Chào bạn! Mình là V&V Florielle AI. Bạn cần mình tư vấn chọn mẫu hoa, ý nghĩa hoa hay liên hệ hỗ trợ ạ?'
        : 'Chào bạn! Mình là V&V Florielle AI. Bạn cần mình tư vấn chọn mẫu hoa, thời gian giao hàng hay chính sách cọc đơn ạ?',
      time: 'Vừa xong'
    }
  ]);

  const getMascotSize = (w: number) => (w >= 640 ? 80 : 64);

  // Initial draggable position (Mid-left safe zone on < 1024px, left-center on Desktop)
  const getDefaultPos = () => {
    if (typeof window !== 'undefined') {
      const h = window.innerHeight;
      if (window.innerWidth < 1024) {
        return {
          x: 12,
          y: Math.max(115, Math.min(Math.round(h * 0.48), h - 235)),
        };
      }
      return {
        x: 12,
        y: Math.max(80, Math.round((h - 80) / 2)),
      };
    }
    return { x: 12, y: 340 };
  };

  const [pos, setPos] = useState(getDefaultPos);
  const [dimensions, setDimensions] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 375,
    height: typeof window !== 'undefined' ? window.innerHeight : 667,
  }));
  const [isDragging, setIsDragging] = useState(false);
  const isDraggingRef = useRef(false);
  const hasMovedRef = useRef(false);
  const hasUserMovedRef = useRef(false);
  const lastToggleTimeRef = useRef(0);
  const dragStartRef = useRef({ mouseX: 0, mouseY: 0, initialX: 0, initialY: 0 });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll messages in chat drawer
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Keep mascot cleanly positioned & inside viewport on window resize
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const size = getMascotSize(w);
      setDimensions({ width: w, height: h });
      if (!hasUserMovedRef.current) {
        setPos(getDefaultPos());
      } else {
        setPos((prev) => ({
          x: Math.max(10, Math.min(prev.x, Math.max(10, w - size - 10))),
          y: Math.max(70, Math.min(prev.y, Math.max(70, h - size - 90))),
        }));
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Speech bubble cycling: rotates every 14s on desktop storefront only (disabled on < 768px and /hoi-vien customer portal)
  useEffect(() => {
    if ((currentView as string) === 'customer' || (typeof window !== 'undefined' && window.innerWidth < 768)) {
      setShowBubble(false);
      return;
    }

    let hideTimer: any = setTimeout(() => {
      setShowBubble(false);
    }, 4500);

    const cycleInterval = setInterval(() => {
      if (!isOpen && (currentView as string) !== 'customer' && (typeof window === 'undefined' || window.innerWidth >= 768)) {
        setTipIndex((prev) => (prev + 1) % activeTips.length);
        setShowBubble(true);
        if (hideTimer) clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
          setShowBubble(false);
        }, 4500);
      }
    }, 14000);

    const handleScroll = () => {
      setShowBubble(false);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (hideTimer) clearTimeout(hideTimer);
      clearInterval(cycleInterval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isOpen, currentView]);

  // Pointer drag event handler (Compatible with Mouse & Touch, matching phototiinlove)
  const handlePointerDown = (e: React.PointerEvent) => {
    // If clicked inside chat modal or close buttons, do not trigger drag
    if ((e.target as HTMLElement).closest('.mascot-modal-card')) return;

    isDraggingRef.current = true;
    setIsDragging(true);
    hasMovedRef.current = false;
    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      initialX: pos.x,
      initialY: pos.y,
    };

    const handlePointerMove = (moveEvt: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const dx = moveEvt.clientX - dragStartRef.current.mouseX;
      const dy = moveEvt.clientY - dragStartRef.current.mouseY;

      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        hasMovedRef.current = true;
        hasUserMovedRef.current = true;
      }

      const size = getMascotSize(window.innerWidth);
      const newX = Math.max(10, Math.min(window.innerWidth - size - 10, dragStartRef.current.initialX + dx));
      const newY = Math.max(70, Math.min(window.innerHeight - size - 90, dragStartRef.current.initialY + dy));
      setPos({ x: newX, y: newY });
    };

    const handlePointerUp = () => {
      isDraggingRef.current = false;
      setIsDragging(false);
      // If dragged, set a small timestamp to suppress false click trigger
      if (hasMovedRef.current) {
        lastToggleTimeRef.current = Date.now();
      }
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
  };

  const handleMascotClick = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    const now = Date.now();
    // Debounce guard: strictly prevent dual-fire / rapid double click within 350ms
    if (now - lastToggleTimeRef.current < 350) {
      return;
    }

    // Only toggle if not dragged
    if (!hasMovedRef.current) {
      lastToggleTimeRef.current = now;
      setIsOpen((prev) => !prev);
      setShowBubble(false);
    }
  };

  const handleSendQuestion = (questionText: string, predefinedAnswer?: string) => {
    if (!questionText.trim()) return;

    const userMsg: MascotMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: questionText.trim(),
      time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Generate response (Supports instant local theme control + Gemini Flash when API key is configured)
    const runResponse = async () => {
      let replyText = predefinedAnswer;

      if (!replyText) {
        const lower = questionText.toLowerCase();
        const asksTheme =
          lower.includes('chế độ') ||
          lower.includes('giao diện') ||
          lower.includes('nền ') ||
          lower.includes('dark') ||
          lower.includes('light') ||
          lower.includes('ban đêm') ||
          lower.includes('ban ngày') ||
          lower.includes('màu tối') ||
          lower.includes('màu sáng');

        if (asksTheme && (lower.includes('tự động') || lower.includes('auto') || lower.includes('hệ thống') || lower.includes('thiết bị'))) {
          setThemeMode('auto');
          replyText = 'V&V Florielle AI đã chuyển sang chế độ Tự động (đồng bộ Sáng/Tối theo thiết bị của bạn) rồi nha! 🌓';
        } else if (
          (asksTheme && (lower.includes('tối') || lower.includes('dark') || lower.includes('ban đêm')) && !lower.includes('tắt')) ||
          lower.includes('bật tối') ||
          lower.includes('bật dark') ||
          lower.includes('dark mode')
        ) {
          setThemeMode('dark');
          replyText = 'V&V Florielle AI đã bật chế độ Tối (kính khói dịu mắt) cho bạn rồi nha! 🌙';
        } else if (
          (asksTheme && (lower.includes('sáng') || lower.includes('light') || lower.includes('ban ngày'))) ||
          lower.includes('tắt tối') ||
          lower.includes('tắt dark') ||
          lower.includes('bật sáng') ||
          lower.includes('light mode')
        ) {
          setThemeMode('light');
          replyText = 'V&V Florielle AI đã chuyển sang chế độ Sáng tinh khôi cho bạn rồi nha! ☀️';
        }
      }

      if (!replyText && settings?.geminiApiKey) {
        setIsAiThinking(true);
        try {
          const systemPrompt = `Bạn là V&V Florielle AI 🌸 - Trợ lý AI dễ thương, am hiểu sâu sắc về hoa tươi nghệ thuật và tận tâm của "Tiệm Hoa V&V Florielle" (Hà Nội, Hotline/Zalo: ${settings.hotline || '0906.721.442'}, Địa chỉ: ${settings.address || '105 Doãn Kế Thiện, Cầu Giấy, Hà Nội'}).
Đặc điểm trả lời của V&V Florielle AI:
- Xưng hô ngọt ngào, gần gũi: "V&V Florielle AI chào bạn nè 💕", "V&V Florielle AI tư vấn cho bạn nha 🌸", dùng emoji hoa lá xinh xắn.
- Tư vấn chọn hoa theo ngân sách và dịp tặng: Hoa sinh nhật ngọt ngào, hoa tình yêu lãng mạn, hoa chúc mừng thanh lịch (tầm giá phổ biến từ 160.000đ đến 350.000đ, hoặc liên hệ để tham khảo mẫu thiết kế riêng).
- Gợi ý câu chúc, lời nhắn thiệp mừng ý nghĩa, cảm xúc theo từng người nhận (người yêu, mẹ, sếp, bạn thân).
- Tư vấn cách chăm sóc hoa tươi bền lâu (thay nước mỗi ngày, cắt vát gốc 45 độ, tránh ánh nắng gắt).
- Trả lời súc tích, ấm áp, dưới 100 từ, tự nhiên và khuyến khích đặt hoa tại tiệm.`;

          const chatModels = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3.8-flash'];
          for (const model of chatModels) {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 6000);
            try {
              const resp = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${settings.geminiApiKey}`,
                {
                  method: 'POST',
                  signal: controller.signal,
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    system_instruction: {
                      parts: [{ text: systemPrompt }]
                    },
                    contents: [
                      {
                        role: 'user',
                        parts: [{ text: questionText }]
                      }
                    ],
                    generationConfig: {
                      temperature: 0.7,
                      maxOutputTokens: 220
                    }
                  })
                }
              );

              if (resp.ok) {
                const data = await resp.json();
                const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
                if (aiText) {
                  replyText = aiText.trim();
                  break;
                }
              } else if (resp.status === 400 || resp.status === 401 || resp.status === 403) {
                break;
              }
            } catch (err) {
              console.warn(`Gemini AI fallback on model ${model}:`, err);
            } finally {
              clearTimeout(timer);
            }
          }
        } catch (err) {
          console.warn('Gemini AI fallback:', err);
        } finally {
          setIsAiThinking(false);
        }
      }

      if (!replyText) {
        const lower = questionText.toLowerCase();
        const matchedFaq = activeFaqs.find((f) =>
          lower.includes(f.q.toLowerCase().slice(0, 8)) ||
          (lower.includes('ship') && f.q.includes('ship')) ||
          (lower.includes('giao') && f.q.includes('bao lâu')) ||
          (lower.includes('tươi') && f.q.includes('tươi')) ||
          (lower.includes('cọc') && f.q.includes('VietQR')) ||
          (lower.includes('tặng') && f.q.includes('tặng')) ||
          (lower.includes('điểm') && f.q.includes('Hội viên')) ||
          (lower.includes('địa chỉ') && f.q.includes('ở đâu'))
        );

        if (matchedFaq) {
          replyText = matchedFaq.a;
        } else if (lower.includes('giá') || lower.includes('bao nhiêu')) {
          replyText = 'Các mẫu bó hoa thiết kế tại V&V Florielle hiện có mức giá tham khảo phổ biến từ 160.000đ đến 350.000đ (tùy kích thước và loại hoa như ly kép, hoa nhập, hoa quả tươi). Một số mẫu đặt riêng bạn có thể liên hệ trực tiếp để được báo giá chi tiết nha! 💕';
        } else if (lower.includes('hotline') || lower.includes('liên hệ') || lower.includes('sđt') || lower.includes('zalo')) {
          replyText = `Hotline và Zalo tư vấn 24/7 của tiệm là: ${settings.hotline}. Bạn có thể bấm gọi ngay hoặc nhắn tin để Florist hỗ trợ thiết kế mẫu riêng nha!`;
        } else {
          replyText = isShowcaseMode
            ? `Cảm ơn bạn đã hỏi nè! V&V Florielle AI ghi nhận câu hỏi "${questionText}". Bạn có thể lưu mẫu yêu thích vào Bộ sưu tập hoặc liên hệ qua Hotline: ${settings.hotline} để được tư vấn thêm nha! 💕`
            : `Cảm ơn bạn đã hỏi nè! V&V Florielle AI ghi nhận câu hỏi "${questionText}". Tiệm Hoa V&V Florielle luôn sẵn sàng hỗ trợ bạn giao hoa tươi hỏa tốc và tư vấn mẫu riêng qua Hotline: ${settings.hotline} nha! 💕`;
        }
      }

      const botMsg: MascotMessage = {
        id: `bot-${Date.now()}`,
        sender: 'mascot',
        text: replyText,
        time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
    };

    runResponse();
  };

  const handleSpeakMessage = (text: string) => {
    testCuteVoice(text);
  };

  // Determine if mascot is in the right half of the screen
  const isRightSide = pos.x > (typeof window !== 'undefined' ? window.innerWidth / 2 : 500);

  // Check screen width
  const isMobile = dimensions.width < 640;

  // Comfortable chat card dimensions:
  // Mobile: full-width feel with comfortable padding, max width 360px
  const cardWidth = isMobile ? Math.min(dimensions.width - 32, 360) : 380;
  // Mobile height: comfortable size (480px, capped at viewport height - 110 to ensure room for the flying mascot above)
  const maxAvailableCardHeight = Math.max(340, dimensions.height - 110);
  const cardHeight = isMobile ? Math.min(480, maxAvailableCardHeight) : 520;

  // Center the card on mobile
  const mobileCardLeft = Math.max(16, Math.round((dimensions.width - cardWidth) / 2));
  // Place card vertically: centered if screen is tall enough, but top is at least 74px so the mascot sits cleanly above it
  const mobileCardTop = Math.max(74, Math.round((dimensions.height - cardHeight) / 2));

  // Mascot dynamic position:
  // When chat opens on mobile, mascot smoothly flies to top-left OUTSIDE the chat frame!
  // X: aligned with card's left edge
  // Y: sits directly above the card's top edge (mobileCardTop - 68px)
  const targetX = isMobile && isOpen ? mobileCardLeft : pos.x;
  const targetY = isMobile && isOpen ? Math.max(6, mobileCardTop - 68) : pos.y;

  // Calculate smart desktop position for the chat window
  const chatLeft = Math.max(16, Math.min(dimensions.width - 400, isRightSide ? pos.x - 390 : pos.x + 80));
  const chatTop = Math.max(70, Math.min(dimensions.height - 540, pos.y - 180));

  const mascotSrc = (settings.mascotImageUrl || '/images/mascot/mascot-1.webp').replace(/\.png$/i, '.webp');

  return (
    <>
      {/* 1. DRAGGABLE FLOATING AI MASCOT (Matching phototiinlove) */}
      <div
        className={`floating-mascot-wrapper fixed ${isOpen ? 'z-[95]' : 'z-40'} select-none touch-none flex items-center cursor-pointer group`}
        style={{
          left: `${targetX}px`,
          top: `${targetY}px`,
          touchAction: 'none',
          transition: isDragging
            ? 'none'
            : 'left 0.35s cubic-bezier(0.16, 1, 0.3, 1), top 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        onPointerDown={handlePointerDown}
        onClick={handleMascotClick}
      >
        {/* Floating Greeting Speech Bubble (Dynamic Left / Right depending on screen position) */}
        {!isOpen && showBubble && (currentView as string) !== 'customer' && (
          <div
            onClick={handleMascotClick}
            className={`absolute top-1/2 -translate-y-1/2 w-64 p-3 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-emerald-300 dark:border-emerald-500/35 shadow-xl text-xs text-slate-800 dark:text-slate-100 cursor-pointer animate-in fade-in zoom-in-95 duration-200 group hover:border-emerald-500 z-10 ${
              isRightSide ? 'right-full mr-3.5' : 'left-full ml-3.5'
            }`}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowBubble(false);
              }}
              className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white flex items-center justify-center text-[10px]"
            >
              ×
            </button>
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300 mb-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              <span>V&amp;V Florielle AI</span>
            </div>
            <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-snug">
              {activeTips[tipIndex % activeTips.length]}
            </p>

            {/* Bubble arrow pointing towards mascot */}
            <div
              className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white/95 dark:bg-slate-900/95 border-emerald-300 dark:border-emerald-500/35 rotate-45 ${
                isRightSide
                  ? '-right-1.5 border-t border-r'
                  : '-left-1.5 border-b border-l'
              }`}
            />
          </div>
        )}

        {/* Transparent Floating Mascot (NO Circular Container / Always shows brand logo) */}
        <div
          onClick={handleMascotClick}
          className="relative group cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95"
          title="V&V Florielle AI (Bấm để trò chuyện)"
        >
          {/* Always display the transparent floral mascot logo with dynamic buoyant floating & swaying animation */}
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center select-none animate-mascot-float">
            <img
              src={mascotSrc}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = '/images/mascot/mascot-1.webp';
              }}
              alt="V&V Florielle AI"
              className={`w-full h-full object-contain pointer-events-none filter drop-shadow-[0_6px_16px_rgba(5,150,105,0.28)] transition-all duration-300 ${
                isOpen ? 'scale-105 drop-shadow-[0_8px_20px_rgba(4,120,87,0.45)]' : ''
              }`}
            />
          </div>

          {/* Online status indicator dot (Emerald when idle, pulsing amber when chat is active) */}
          <span
            className={`absolute top-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm flex items-center justify-center pointer-events-none transition-colors duration-300 ${
              isOpen ? 'bg-amber-400 animate-pulse' : 'bg-emerald-500'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
          </span>
        </div>
      </div>

      {/* 2. INTERACTIVE AI MASCOT CHAT DRAWER / WINDOW (Anchored near Mascot) */}
      {isOpen && (
        <>
          {/* Backdrop for clean dismissal on both mobile and desktop */}
          <div
            className="fixed inset-0 z-[85] bg-black/20 backdrop-blur-2xs cursor-pointer"
            onClick={() => setIsOpen(false)}
          />

          <div
            className="mascot-modal-card fixed z-[90] flex flex-col bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl rounded-3xl border border-white/90 dark:border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.22),inset_0_1.5px_1px_rgba(255,255,255,1)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            style={
              isMobile
                ? {
                    left: `${mobileCardLeft}px`,
                    top: `${mobileCardTop}px`,
                    width: `${cardWidth}px`,
                    height: `${cardHeight}px`,
                  }
                : {
                    left: `${chatLeft}px`,
                    top: `${chatTop}px`,
                    width: '380px',
                    height: '520px',
                    maxHeight: '85vh',
                  }
            }
          >
            {/* Header */}
            <div className="p-3.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md items-center justify-center shadow-xs border border-white/30 overflow-hidden">
                  <img
                    src={mascotSrc}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/images/mascot/mascot-1.webp';
                    }}
                    alt="V&V Florielle AI"
                    className="w-7 h-7 object-contain"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-sm">V&amp;V Florielle AI</h3>
                    {isAdmin && (
                      <span className="text-[9px] font-black bg-white text-emerald-800 px-1.5 py-0.2 rounded-full flex items-center gap-0.5">
                        {settings.geminiApiKey ? <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-2.5 h-2.5 object-contain" /> : null}
                        <span>{settings.geminiApiKey ? 'Gemini AI' : 'AI 24/7'}</span>
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-emerald-100 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                    <span>{isShowcaseMode ? 'Giải đáp mẫu hoa & hỗ trợ' : 'Giải đáp thông tin tiệm hoa & dịch vụ'}</span>
                  </p>
                </div>
              </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => cycleThemeMode()}
                    className={`px-2 py-1 rounded-xl flex items-center gap-1 text-[10px] font-bold border transition-all cursor-pointer ${
                      themeMode === 'dark'
                        ? 'bg-slate-900/90 border-indigo-400/50 text-sky-200 hover:bg-slate-800'
                        : themeMode === 'auto'
                        ? 'bg-indigo-700/80 border-sky-300/60 text-white hover:bg-indigo-700'
                        : 'bg-sky-500/90 border-white/60 text-white hover:bg-sky-400'
                    }`}
                    title="Chuyển chế độ Sáng / Tối / Tự động"
                  >
                    <img
                      src={
                        themeMode === 'dark'
                          ? '/icons/clay/icon-weather-moon-3d.webp'
                          : themeMode === 'auto'
                          ? '/icons/2d-clean/icon-theme-auto-2d.webp'
                          : '/icons/clay/icon-weather-sun-3d.webp'
                      }
                      alt="Giao diện"
                      className="w-3.5 h-3.5 object-contain shrink-0"
                    />
                    <span>{themeMode === 'dark' ? 'Tối' : themeMode === 'auto' ? 'Auto' : 'Sáng'}</span>
                  </button>
                  <button
                    onClick={() => testCuteVoice(isShowcaseMode ? 'Chào bạn nha! Mình là V&V Florielle AI đây nè!' : 'Chào bạn nha! Mình là V&V Florielle AI của Tiệm Hoa V&V Florielle đây nè!')}
                    className="p-1.5 rounded-xl text-white/80 hover:text-white hover:bg-white/20 transition-colors"
                    title="Nghe thử giọng đọc AI"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-xl text-white/80 hover:text-white hover:bg-white/20 transition-colors"
                    title="Đóng trợ lý"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Quick FAQ Chips: Co giãn 2 hàng flex-wrap trên mobile, không bị khuất ngang */}
              <div className="px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200/80 dark:border-white/10 flex flex-wrap items-center gap-1 text-xs">
                <span className="text-[9.5px] font-bold text-slate-400 dark:text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1 mr-0.5">
                  <HelpCircle className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  <span>Hỏi nhanh:</span>
                </span>
                {activeFaqs.map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendQuestion(chip.q, chip.a)}
                    className="py-0.5 px-2 rounded-lg bg-white dark:bg-slate-900/85 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-[10px] font-semibold text-slate-700 dark:text-slate-200 hover:text-emerald-800 dark:hover:text-emerald-300 border border-slate-200/80 dark:border-white/10 hover:border-emerald-300 whitespace-nowrap shadow-2xs transition-all cursor-pointer"
                  >
                    {chip.q}
                  </button>
                ))}
              </div>

              {/* Chat Messages Body */}
              <div className="flex-1 p-3 overflow-y-auto space-y-2.5 text-xs no-scrollbar">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 items-start ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.sender === 'mascot' && (
                    <div className="w-7 h-7 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 flex items-center justify-center shrink-0 shadow-xs border border-emerald-200 dark:border-emerald-500/30 overflow-hidden">
                      <img src={settings.mascotImageUrl || '/images/mascot/mascot-1.webp'} alt="V&V Florielle AI" className="w-5 h-5 object-contain" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] p-3 rounded-2xl leading-relaxed shadow-xs ${
                      msg.sender === 'user'
                        ? 'bg-emerald-600 text-white rounded-tr-none'
                        : 'bg-slate-100/90 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-200/60 dark:border-white/10'
                    }`}
                  >
                    <p className="text-xs leading-relaxed">{msg.text}</p>
                    <div
                      className={`mt-1 flex items-center justify-between text-[9px] ${
                        msg.sender === 'user' ? 'text-emerald-200' : 'text-slate-400'
                      }`}
                    >
                      <span>{msg.time}</span>
                      {msg.sender === 'mascot' && (
                        <button
                          onClick={() => handleSpeakMessage(msg.text)}
                          className="hover:text-emerald-700 dark:hover:text-emerald-300 flex items-center gap-0.5 ml-2 font-semibold"
                          title="Đọc bằng giọng AI nữ"
                        >
                          <Volume2 className="w-3 h-3" />
                          <span>Nghe</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {isAiThinking && (
                <div className="flex gap-2 items-start justify-start animate-in fade-in duration-200">
                  <div className="w-7 h-7 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 flex items-center justify-center shrink-0 shadow-xs border border-emerald-200 dark:border-emerald-500/30 overflow-hidden">
                    <img src={settings.mascotImageUrl || '/images/mascot/mascot-1.webp'} alt="V&V Florielle AI" className="w-5 h-5 object-contain" />
                  </div>
                  <div className="p-2.5 px-3.5 rounded-2xl bg-white/95 dark:bg-slate-800/90 text-emerald-950 dark:text-emerald-100 rounded-tl-none border border-emerald-200 dark:border-emerald-500/30 shadow-2xs flex items-center gap-2 text-xs">
                    <img src="/icons/clay/icon-sparkles-3d.webp" alt="" className="w-3.5 h-3.5 object-contain animate-pulse" />
                    <span className="font-medium text-[11px]">V&amp;V Florielle AI đang suy nghĩ câu trả lời cho bạn nè...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendQuestion(inputText);
              }}
              className="p-2.5 bg-white dark:bg-slate-900/95 border-t border-slate-100 dark:border-white/10 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Hỏi V&V Florielle AI về hoa, dịch vụ, giao hàng..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="glass-input flex-1 text-xs py-2 px-3 rounded-xl"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-40 transition-colors shadow-sm"
                title="Gửi câu hỏi"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </>
      )}
    </>
  );
};
