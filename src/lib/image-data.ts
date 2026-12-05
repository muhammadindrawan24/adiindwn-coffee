export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  blur: string;
};

export const images = {
  "hero": { src: "/images/hero.webp", width: 2560, height: 1440, blur: "data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAADQAwCdASoUAA0APwForE6rJiQiMAgBYCAJZQCdACPsQUkd62bKkfIA/tu4jtgqaEBn+ZJUg9EYunv/b7fpXtso9ybX2QUXL64M/fTd4GYy/VTZuPuxEPimWD0AAA==" },
  "craft-roast": { src: "/images/craft-roast.webp", width: 1100, height: 1400, blur: "data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAACwAwCdASoUAA0APwFqrE8rJaQiMAgBYCAJQBOgA8Nk0i7cVofSgAD+mJDstwXL/FquGs5WMBcYa1x2UOidTch6l52XnFcy4f6lLiCcacTvzSiOTxLmx2B6zlB3Y9LuQNW3qHX3XiR3chCV+mBtCBy1uEmAAA==" },
  "craft-green": { src: "/images/craft-green.webp", width: 1100, height: 1400, blur: "data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAADQAwCdASoUAA0APwFqrU8rJaQiMAgBYCAJaQAASl8zOwA+LWUXPUAA/s99dzV0UBvy97nBa13xhAt3DIH3we0oP4mPq8I+DTiBMRud10hT3tQr1NHba80ILwHz5kYuL4N/NcnMbYNndlcwwWX8TaHfU3YVBkBSVnYCAAAA" },
  "craft-brew": { src: "/images/craft-brew.webp", width: 1100, height: 1400, blur: "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAADQAwCdASoUAA0APwFqrk8rJiQiMAgBYCAJZQC+SCG7MAfm+N+7UiAA/m9VMhSZY6LcpclEndvEO3VwuE/QEE+Ey2/+qNV27Fg9R1+faePQvjzxyOh5Cx0nXOojgAAA" },
  "menu-espresso": { src: "/images/menu-espresso.webp", width: 1000, height: 1250, blur: "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAABQBACdASoUAA0APwFqrE6rJiQiMAgBYCAJZQCw7Yuk4I30ZrsVf6/ck00AAP7o9UPr54Akm1aaxmYXcqu/LSnmGzv76LfkZrR43woC5WT+E4RicWrYWar0aUTZm0A42qUhpov99jb9zqSH+s2v1oqsAQCLYwAA" },
  "menu-latte": { src: "/images/menu-latte.webp", width: 1000, height: 1250, blur: "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAADQAwCdASoUAA0APwFqrE6rJiQiMAgBYCAJQBfnAxpoPr3bbdTA4AAA/uz8/r9Mxjf/d0IkEriF8UTzlNrop66kRlnUjxY2Oaa92CuGa4c0U2/W4hUCVIJQ23uF1vrrXXrDlweumw5Nm7+/5zp6JwJdXPYuaCx4chQAAA==" },
  "menu-v60": { src: "/images/menu-v60.webp", width: 1000, height: 1250, blur: "data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAACwAwCdASoUAA0APwFqrE6rJiQiMAgBYCAJYgCw7BaXm1w05TAscADv73x8U8JnhmN9uVl2bijheKPzefqhe3BM7LUuJyDjtu/T0XKiYr+6iAXMKrf/p3hLfQVyPfQHkv4yUfQiPLyGZsFa5xFX+YpqZvgAAA==" },
  "menu-chemex": { src: "/images/menu-chemex.webp", width: 1000, height: 1250, blur: "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAABQBACdASoUAA0APwFqrE8rJiQiMAgBYCAJQBOmUABs6ZwUX8vwBU+sfTMQAP7Q3reJxWjeTSAbo1TePfevDHEOdzclSI+A0wvWmhirlkQQX3q2VZFI3GqNZsOoiFLxAsBZTOmpK867pSqYBcK5pWdsBeHWI8CSn6OfqjykYRWCISAA" },
  "menu-coldbrew": { src: "/images/menu-coldbrew.webp", width: 1000, height: 1250, blur: "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAAAQBACdASoUAA0APwFqrE8rJiQiMAgBYCAJYwC7MoACEbEu5trfw9PkAADOOtSkFtbrFRZpquO+ZHk4FpwDYKLzHfOhSuFlsOvMbtxZf6XPLAXg/D/HF/SfGAIxvKCCxL3xEgQKE4NcAbUUkYAAAA==" },
  "menu-tonic": { src: "/images/menu-tonic.webp", width: 1000, height: 1250, blur: "data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAAAQBACdASoUAA0APwFqrE8rJiQiMAgBYCAJYwCdBagBn0vfefDQEuowAAD9TrXJC5cpyI0LaP6SFRTzsUfyxHKQWCbRmD8MuQo+BmmkxsA+WCzb5N/QxPeqlK9MQuYTu5mRsBTLjfiv2BtLW+RGo/s7sAA=" },
  "menu-croissant": { src: "/images/menu-croissant.webp", width: 1000, height: 1250, blur: "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAABwBACdASoUAA4APwFqrE8rJaQiMAgBYCAJbACdMoADRGmmc0o+fDoKwYciAAD94V+7g9mQagRQLyeP+Y2BDxXqp3l8HJuZJaF8GpbkTQw1MD/R9flszstzfX+3I48aiwJJtH48eXUUcVhxcHfOQCKtjgSWhPRvvutirXb6mQtqiNLeMrjvSy8OL4jufMAA" },
  "menu-pain": { src: "/images/menu-pain.webp", width: 1000, height: 1250, blur: "data:image/webp;base64,UklGRqQAAABXRUJQVlA4IJgAAACQBACdASoUAA4APwForE6rJaQiMAgBYCAJbACdMoMYOGbb/4BA/Uy5+ipDSAAA+Q5J/oRilWiNctA5gUfw6JqQAf73JBZnSgTptHU2mQs7l7gSScVqrw1wvNFr4GYwY9uBKhslXj3OjflgHajLVKDKGTVuSAIu9R3MK5sPOO5gShpc15NSsXeP8xT2etdIuKnEnZFH6AAAAA==" },
  "menu-cookie": { src: "/images/menu-cookie.webp", width: 1000, height: 1250, blur: "data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAADQAwCdASoUAA0APwFqrE6rJiQiMAgBYCAJbACsABCNmHPI/fD5f5AA/okSVKXqqk1LSm6HpApSoaiD8HJYz/JjaU9BoixY62XEU1NAEU0+DwKzzTZzGVg8nh39JkwtyiRl2CCIb5+GJBtOAG5CwNa06vlE9P/4aW3t80uYJXZc/c+vdt7We0FpiAc6W/0AAAA=" },
  "interior-1": { src: "/images/interior-1.webp", width: 1600, height: 1100, blur: "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAADQAwCdASoUAA0APwForE6rJaQiMAgBYCAJZQDE2CG/N28bP4KdVJQA/uk5FR+4+OYCYTyRgSgKKNVsnfN0BYs7ridi3giRHSbTRg9BokyL4E95qTzljqKi03YqNq8r/zK7iZV3ayMWyzrUAAA=" },
  "interior-2": { src: "/images/interior-2.webp", width: 1100, height: 1400, blur: "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAAAQBACdASoUAA0APwFqrE8rJiQiMAgBYCAJYgCdIJPDMKLNWLEJBFjSYAD+2rcNBlbUWeX4ZUXGLD4he33b8p2xFAw3eHHceIDO4jonMRLsllh+dD6qu8ti4oa+DTDcE5PH8c9PFScbAjDGa9DrdYPNGVCgzoVBVz4N8PWAAAA=" },
  "interior-3": { src: "/images/interior-3.webp", width: 1400, height: 1000, blur: "data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAACwAwCdASoUAA0APwForE6rJaQiMAgBYCAJZACdMoABB2vJg2poAAD6heb7Prrx7QlPhdbM+Zf4UZHcBg/PPHPH+CUVnTOeED5DDhMZFT1uRGhJOqqvNH1ZyjuJ55QBPZbu/sGpcAA=" },
  "barista": { src: "/images/barista.webp", width: 1100, height: 1400, blur: "data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAABQBACdASoUAA0APwFqrU8rJaQiMAgBYCAJaACdEfgWP+RXYXtWJpcvpMGgAP7Ry9ZcX80+In7d0PIjMW6E2JF4wAvqITZjAuZtr+RM2cwWDyBVs1csqgdRl75QompTHsZquIXTmXxA3nxrPMLOTG7on1f47DiWe7ODkQoL7sqxfWjDqm9dGY9fR+0YgTv/PZma2Cw/Z7dTspCEmUAAAA==" },
  "steam": { src: "/images/steam.webp", width: 1600, height: 1000, blur: "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAADwAwCdASoUAA0APwFqrE8rJiQiMAgBYCAJYwC/OYuaginnukPuvLQwAPqYMAmeOAW8nGZUJx/5J3A5tqc8p9QKqSr8spRzufc2TgYyQFH7k3QzHklpxnMpb4iCAUq5oiRlGD40PrllVge1owqzePiFdGjGeCBCCRAAAA==" },
  "beans-texture": { src: "/images/beans-texture.webp", width: 1600, height: 1000, blur: "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAAAQAwCdASoUAA0APwFqrE8rJiQiMAgBYCAJZwAAW/CnnAAA/uk9eksOtcFaXaDmSSsnXZyPg9LeAjzezxi6ddj3NiO1/XAA" },
  "cupping": { src: "/images/cupping.webp", width: 1400, height: 1000, blur: "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAACwAwCdASoUAA0APwFqrE6rJiQiMAgBYCAJYwCdABbs1Dl6g7K2IAD+QFJtVTtzbac0nMUB51uE/Z7D8GcwH8XT/t5WVYAPCgWzlNp9tKMtSYIHsNQ9eq5lEJiwutEcXOsrtM1ThE7upqPKLgomd0K07BggVsDuRNUgAA==" },
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof images;
