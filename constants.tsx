
import { WeddingEvent } from './types';

export const BRIDE_NAME = "Nguyễn Hải";
export const GROOM_NAME = "Hoàng Tuấn";
export const WEDDING_DATE = new Date("2026-01-24T13:00:00");

export const EVENTS: WeddingEvent[] = [
  {
    title: "LỄ VU QUY",
    time: "13 giờ",
    day: "THỨ BẢY",
    date: "24 THÁNG 1, 2026",
    lunarDate: "6 tháng 12 năm Ất Tỵ",
    location: "TẠI TƯ GIA NHÀ GÁI",
    address: "Thôn Tòng Lệnh 1, xã Nghĩa Phương, Bắc Ninh",
    mapLink: "https://maps.google.com"
  },
  {
    title: "TIỆC CƯỚI",
    time: "9 giờ",
    day: "CHỦ NHẬT",
    date: "25 THÁNG 1, 2026",
    lunarDate: "7 tháng 12 năm Ất Tỵ",
    location: "TẠI TƯ GIA NHÀ GÁI",
    address: "Thôn Tòng Lệnh 1, xã Nghĩa Phương, Bắc Ninh",
    mapLink: "https://maps.google.com"
  }
];

export const GALLERY_IMAGES = [
  "https://picsum.photos/800/1200?random=1",
  "https://picsum.photos/800/800?random=2",
  "https://picsum.photos/800/800?random=3",
  "https://picsum.photos/1200/800?random=4",
  "https://picsum.photos/800/800?random=5",
  "https://picsum.photos/800/800?random=6",
];

export const BANK_INFO = {
  accountName: "NGUYEN THI HAI",
  accountNumber: "1907 1846 5580 18",
  bankName: "TECHCOMBANK",
  qrUrl: "https://api.vietqr.io/image/970407-19071846558018-qr_only.jpg?accountName=NGUYEN%20THI%20HAI"
};
