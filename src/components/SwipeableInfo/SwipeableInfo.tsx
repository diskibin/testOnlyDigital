import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Swiper as SwiperType } from "swiper/types";
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import './SwipeableInfo.scss';

export interface SwipeableDataProps {
  id: number;
  datesInfo: {
    year: number;
    text: string;
  }[]
}

export const SwipeableInfo: React.FC<SwipeableDataProps> = ({ id, datesInfo }) => {
  const swiperRef = useRef<SwiperType>(null);

  return (
    <div className={"swipeableInfoArea swipeableInfoArea-" + id}>
      <div className="swipeableButtonArea">
        <div
          onClick={() => {
            swiperRef.current?.slidePrev()
          }}
          className="swipeableButton"
        >
          <p className="swipeableButtonText">{"<"}</p>
        </div>
      </div>
      <Swiper className="mySwiper" slidesPerView={1.5} modules={[Pagination]} pagination={true}
              breakpoints={{
                769: { slidesPerView: 3 },
              }}
              onSwiper={(swiper: SwiperType) => {
                swiperRef.current = swiper;
              }}>
        {datesInfo.map(item => {
          return (
            <SwiperSlide>
              <p className="swiperSlideYear">{item.year}</p>
              <p className="swiperSlideText">{item.text}</p>
            </SwiperSlide>
          )
        })}
      </Swiper>
      <div className="swipeableButtonArea">
        <div
          onClick={() => {
            swiperRef.current?.slideNext()
          }}
          className="swipeableButton"
        >
          <p className="swipeableButtonText">{">"}</p>
        </div>
      </div>
    </div>
  )
};
