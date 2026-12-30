/* 관리자(admin.html)에서 내보낸 사이트 설정 파일.
   이 파일을 저장소에 커밋·푸시하면 공개 사이트에 반영됩니다.
   bookStores는 scripts/apply-availability.js 가 3개 서점(교보문고/예스24/알라딘) 실검색 결과로 생성:
     off  = 판매 확인 안 되는 서점(아이콘 숨김), urls = 판매 페이지 직접 링크
   형식 예:
   window.CROWN_CONFIG = {
     "hero": "이미지 경로 또는 URL",
     "covers": { "<도서ID>": "이미지 경로 또는 URL" },
     "middles": ["배너1", ...5],
     "cust": ["고객배너1", ...3],
     "stores": [ { "name": "교보문고", "icon": "아이콘", "pattern": "링크 템플릿({q}=제목)" }, ... ],
     "bookStores": { "<도서ID>": { "off": ["숨길 서점 이름"], "urls": { "서점 이름": "직접 구매 링크" } } }
   };
*/
window.CROWN_CONFIG = {
  "bookStores": {
    "1509604101": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643519",
        "예스24": "https://www.yes24.com/Product/Goods/56019297",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=122232834"
      }
    },
    "1511424105": {
      "urls": {
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=292247436",
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000642831",
        "예스24": "https://www.yes24.com/Product/Goods/56936277"
      }
    },
    "1511766725": {
      "off": [
        "교보문고"
      ],
      "urls": {
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=124588615",
        "예스24": "https://www.yes24.com/Product/Goods/57252446"
      }
    },
    "1515475439": {
      "off": [
        "알라딘"
      ],
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000642838",
        "예스24": "https://www.yes24.com/Product/Goods/101667331"
      }
    },
    "1528793388": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643594",
        "예스24": "https://www.yes24.com/Product/Goods/61513793",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=150018346"
      }
    },
    "1536300384": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643609",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=167347294",
        "예스24": "https://www.yes24.com/Product/Goods/64416240"
      }
    },
    "1537344941": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643517",
        "예스24": "https://www.yes24.com/Product/Goods/30173108",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=168900421"
      }
    },
    "1537409649": {
      "off": [
        "예스24",
        "알라딘"
      ],
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000642989"
      }
    },
    "1542206255": {
      "urls": {
        "예스24": "https://www.yes24.com/Product/Goods/66905769",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=173969649",
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643658"
      }
    },
    "1545041402": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000219542361",
        "예스24": "https://www.yes24.com/Product/Goods/183706765",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=388818189"
      }
    },
    "1550219348": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643537",
        "예스24": "https://www.yes24.com/Product/Goods/69722613",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=182511817"
      }
    },
    "1550465434": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643623",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=183532141",
        "예스24": "https://www.yes24.com/Product/Goods/69730262"
      }
    },
    "1551247610": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643620",
        "예스24": "https://www.yes24.com/Product/Goods/70421910",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=184706289"
      }
    },
    "1552631883": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643543",
        "예스24": "https://www.yes24.com/Product/Goods/59401071",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=257983343"
      }
    },
    "1557972642": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643642",
        "예스24": "https://www.yes24.com/Product/Goods/73308947",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=192182006"
      }
    },
    "1559091994": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643768",
        "예스24": "https://www.yes24.com/Product/Goods/39501918",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=186614609"
      }
    },
    "1568172047": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643675",
        "예스24": "https://www.yes24.com/Product/Goods/78872742",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=207299215"
      }
    },
    "1568187590": {
      "off": [
        "교보문고"
      ],
      "urls": {
        "예스24": "https://www.yes24.com/Product/Goods/78872357",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=207741501"
      }
    },
    "1574039776": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643688",
        "예스24": "https://www.yes24.com/Product/Goods/83491518",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=217164567"
      }
    },
    "1574402735": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000219542368",
        "예스24": "https://www.yes24.com/Product/Goods/183706753",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=388821314"
      }
    },
    "1574408438": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643686",
        "예스24": "https://www.yes24.com/Product/Goods/83848061",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=218454540"
      }
    },
    "1577167945": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000644060",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=261831207",
        "예스24": "https://www.yes24.com/Product/Goods/59702824"
      }
    },
    "1577940360": {
      "off": [
        "알라딘"
      ],
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643896",
        "예스24": "https://www.yes24.com/Product/Goods/87710262"
      }
    },
    "1578452640": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643692",
        "예스24": "https://www.yes24.com/Product/Goods/86009923",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=226597100"
      }
    },
    "1579596039": {
      "off": [
        "알라딘"
      ],
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643912",
        "예스24": "https://www.yes24.com/Product/Goods/87710262"
      }
    },
    "1580711642": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643693",
        "예스24": "https://www.yes24.com/Product/Goods/87485425",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=231120301"
      }
    },
    "1581675820": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643910",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=233311363",
        "예스24": "https://www.yes24.com/Product/Goods/88959511"
      }
    },
    "1583486121": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643923",
        "예스24": "https://www.yes24.com/Product/Goods/110795553",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=298222240"
      }
    },
    "1585282498": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643704",
        "예스24": "https://www.yes24.com/Product/Goods/61851294",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=236519336"
      }
    },
    "1585711711": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643696",
        "예스24": "https://www.yes24.com/Product/Goods/89855090",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=236882669"
      }
    },
    "1588905407": {
      "off": [
        "알라딘"
      ],
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000644093",
        "예스24": "https://www.yes24.com/Product/Goods/90198556"
      }
    },
    "1588905831": {
      "urls": {
        "예스24": "https://www.yes24.com/Product/Goods/90198590",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=239942150",
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643945"
      }
    },
    "1588905979": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643946",
        "예스24": "https://www.yes24.com/Product/Goods/90198613",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=239941818"
      }
    },
    "1590544016": {
      "off": [
        "알라딘"
      ],
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643952",
        "예스24": "https://www.yes24.com/Product/Goods/90396612"
      }
    },
    "1591264358": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643697",
        "예스24": "https://www.yes24.com/Product/Goods/104128254",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=281037406"
      }
    },
    "1591692056": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643951",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=242581301",
        "예스24": "https://www.yes24.com/Product/Goods/90522743"
      }
    },
    "1593066266": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643955",
        "예스24": "https://www.yes24.com/Product/Goods/90895269",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=243720927"
      }
    },
    "1594888776": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643961",
        "예스24": "https://www.yes24.com/Product/Goods/87633696",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=231852219"
      }
    },
    "1595232541": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643957",
        "예스24": "https://www.yes24.com/Product/Goods/91296563",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=246857110"
      }
    },
    "1595387998": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643954",
        "예스24": "https://www.yes24.com/Product/Goods/102716021",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=275556818"
      }
    },
    "1599028773": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000220774204",
        "예스24": "https://www.yes24.com/Product/Goods/195383574",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=400004220"
      }
    },
    "1599030047": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643962",
        "예스24": "https://www.yes24.com/Product/Goods/92335274",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=250587026"
      }
    },
    "1602752205": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643985",
        "예스24": "https://www.yes24.com/Product/Goods/93875422",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=253762485"
      }
    },
    "1607415200": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643543",
        "예스24": "https://www.yes24.com/Product/Goods/59401071",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=257983343"
      }
    },
    "1611041315": {
      "off": [
        "교보문고"
      ],
      "urls": {
        "예스24": "https://www.yes24.com/Product/Goods/97029773",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=261831207"
      }
    },
    "1612170528": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1616572204": {
      "urls": {
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=268053060",
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000644072",
        "예스24": "https://www.yes24.com/Product/Goods/98853263"
      }
    },
    "1618533589": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000644100",
        "예스24": "https://www.yes24.com/Product/Goods/99422465",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=269630836"
      }
    },
    "1619166267": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000644107",
        "예스24": "https://www.yes24.com/Product/Goods/100524570",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=270103875"
      }
    },
    "1620722673": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000644113",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=313958052",
        "예스24": "https://www.yes24.com/Product/Goods/101667331"
      }
    },
    "1621585638": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000644098",
        "예스24": "https://www.yes24.com/Product/Goods/101861143",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=272099187"
      }
    },
    "1626231363": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000643954",
        "예스24": "https://www.yes24.com/Product/Goods/102716021",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=275556818"
      }
    },
    "1628672839": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000644139",
        "예스24": "https://www.yes24.com/Product/Goods/103206496",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=277606422"
      }
    },
    "1633673531": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000200395106",
        "예스24": "https://www.yes24.com/Product/Goods/115991160",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=306316960"
      }
    },
    "1633674505": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000644160",
        "예스24": "https://www.yes24.com/Product/Goods/104128254",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=281037406"
      }
    },
    "1658118245": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000061449261",
        "예스24": "https://www.yes24.com/Product/Goods/110795553",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=298222240"
      }
    },
    "1664247626": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000061896309",
        "예스24": "https://www.yes24.com/Product/Goods/125233430",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=335356486"
      }
    },
    "1669971374": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000200395106",
        "예스24": "https://www.yes24.com/Product/Goods/115991160",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=306316960"
      }
    },
    "1682062694": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000201603393",
        "예스24": "https://www.yes24.com/Product/Goods/118547883",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=315443782"
      }
    },
    "1690341592": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000216102794",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=321466471",
        "예스24": "https://www.yes24.com/Product/Goods/120800313"
      }
    },
    "1697431998": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000210456199",
        "예스24": "https://www.yes24.com/Product/Goods/122958057",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=326541604"
      }
    },
    "1709184892": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000061896309",
        "예스24": "https://www.yes24.com/Product/Goods/125233430",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=335356486"
      }
    },
    "1719808739": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1723625706": {
      "off": [
        "알라딘"
      ],
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000214038415",
        "예스24": "https://www.yes24.com/Product/Goods/131122181"
      }
    },
    "1725850755": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1727337661": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000214417362",
        "예스24": "https://www.yes24.com/Product/Goods/133890598",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=348229744"
      }
    },
    "1727420887": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1730695213": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000214681473",
        "예스24": "https://www.yes24.com/Product/Goods/136756116",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=351478195"
      }
    },
    "1731034641": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1732070514": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000214822570",
        "예스24": "https://www.yes24.com/Product/Goods/139594421",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=352681306"
      }
    },
    "1732250752": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1734424393": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1734931325": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1743137553": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1745555866": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1748579359": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1749602689": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1750734862": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1752546524": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1755501796": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1755750581": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1755751860": {
      "off": [
        "알라딘"
      ],
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000000644177",
        "예스24": "https://www.yes24.com/Product/Goods/105660938"
      }
    },
    "1756111061": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1756111561": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1756263596": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1756281992": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1757400983": {
      "off": [
        "알라딘"
      ],
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000217535111",
        "예스24": "https://www.yes24.com/Product/Goods/153648624"
      }
    },
    "1758098553": {
      "off": [
        "알라딘"
      ],
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000218203505",
        "예스24": "https://www.yes24.com/Product/Goods/154338745"
      }
    },
    "1758183248": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1759127725": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1762485006": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1762756839": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1762757094": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000218440614",
        "예스24": "https://www.yes24.com/Product/Goods/164545602",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=376796991"
      }
    },
    "1762846155": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1762927476": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1762928032": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1763087238": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1763088738": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1764030557": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1764031361": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1764032126": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1764038966": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1764039806": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1764146135": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1764146914": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1764231799": {
      "off": [
        "예스24",
        "알라딘"
      ],
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000218969879"
      }
    },
    "1764576747": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1765353781": {
      "off": [
        "교보문고",
        "알라딘"
      ],
      "urls": {
        "예스24": "https://www.yes24.com/Product/Goods/171567342"
      }
    },
    "1767083138": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1767083737": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1768812005": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1769154546": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000219085265",
        "예스24": "https://www.yes24.com/Product/Goods/175912549",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=384931664"
      }
    },
    "1770103909": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000219182502",
        "예스24": "https://www.yes24.com/Product/Goods/177044724",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=385481984"
      }
    },
    "1772591872": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1775107570": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1775195093": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1775616675": {
      "off": [
        "교보문고",
        "알라딘"
      ],
      "urls": {
        "예스24": "https://www.yes24.com/Product/Goods/185712978"
      }
    },
    "1776841306": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000219791460",
        "예스24": "https://www.yes24.com/Product/Goods/188114826",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=391447453"
      }
    },
    "1776842807": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1776911991": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000219796822",
        "예스24": "https://www.yes24.com/Product/Goods/188187932",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=391490240"
      }
    },
    "1776912865": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000219796829",
        "예스24": "https://www.yes24.com/Product/Goods/188187938",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=391488093"
      }
    },
    "1779774526": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1780031807": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1781512182": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1781743482": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1781752621": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000220293123",
        "예스24": "https://www.yes24.com/Product/Goods/192156467",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=396060346"
      }
    },
    "1782369962": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1782370375": {
      "off": [
        "알라딘"
      ],
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000221337305",
        "예스24": "https://www.yes24.com/Product/Goods/205981681"
      }
    },
    "1783477550": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1783480558": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000220502546",
        "예스24": "https://www.yes24.com/Product/Goods/193466858",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=397849986"
      }
    },
    "1784528703": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1784872369": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1786350992": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1786434313": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1786435717": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1787025819": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1787547634": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1787547949": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1787633073": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000221032679",
        "예스24": "https://www.yes24.com/Product/Goods/195416180",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=400951367"
      }
    },
    "1788409923": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1789112030": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1790126228": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1790585064": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1790668310": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1790917018": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000221564628",
        "예스24": "https://www.yes24.com/Product/Goods/197648324",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=403713846"
      }
    },
    "1791448767": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1792556470": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1793089492": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000221806895",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=405455291",
        "예스24": "https://www.yes24.com/Product/Goods/199466489"
      }
    },
    "1793089824": {
      "off": [
        "교보문고"
      ],
      "urls": {
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=405454001",
        "예스24": "https://www.yes24.com/Product/Goods/199466470"
      }
    },
    "1793090525": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1793092020": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1793157204": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1793157581": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1793602784": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222296752",
        "예스24": "https://www.yes24.com/Product/Goods/199958870",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=406117764"
      }
    },
    "1793847686": {
      "off": [
        "교보문고",
        "알라딘"
      ],
      "urls": {
        "예스24": "https://www.yes24.com/Product/Goods/199961909"
      }
    },
    "1793848224": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1793848756": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1793849283": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1794215707": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000221938164",
        "예스24": "https://www.yes24.com/Product/Goods/200663643",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=406417004"
      }
    },
    "1794216110": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222070502",
        "예스24": "https://www.yes24.com/Product/Goods/200686238",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=406449232"
      }
    },
    "1794371410": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1794371715": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1794372023": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1794372795": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1794373070": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1794373482": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1794373876": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1794374122": {
      "off": [
        "알라딘"
      ],
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000221942473",
        "예스24": "https://www.yes24.com/Product/Goods/200774253"
      }
    },
    "1794802282": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1794802705": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1794803000": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1794803295": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000221950343",
        "예스24": "https://www.yes24.com/Product/Goods/200850469",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=406783458"
      }
    },
    "1794971025": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222018980",
        "예스24": "https://www.yes24.com/Product/Goods/201158690",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=407266461"
      }
    },
    "1794971429": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1794971758": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1795075936": {
      "off": [
        "교보문고",
        "알라딘"
      ],
      "urls": {
        "예스24": "https://www.yes24.com/Product/Goods/57538580"
      }
    },
    "1795076623": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1795077083": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1795488897": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1795489303": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222076315",
        "예스24": "https://www.yes24.com/Product/Goods/202448024",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=407913597"
      }
    },
    "1795489635": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222071396",
        "예스24": "https://www.yes24.com/Product/Goods/202456279",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=407921016"
      }
    },
    "1795489958": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222078698",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=407916105",
        "예스24": "https://www.yes24.com/Product/Goods/192876584"
      }
    },
    "1795490245": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1795598193": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1795598516": {
      "off": [
        "예스24",
        "알라딘"
      ],
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222085628"
      }
    },
    "1795662662": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222085452",
        "예스24": "https://www.yes24.com/Product/Goods/202620585",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=408060397"
      }
    },
    "1795663152": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1795663437": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222089673",
        "예스24": "https://www.yes24.com/Product/Goods/202721152",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=408128035"
      }
    },
    "1795755397": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222131200",
        "예스24": "https://www.yes24.com/Product/Goods/203211746",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=408692022"
      }
    },
    "1796275011": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222131206",
        "예스24": "https://www.yes24.com/Product/Goods/203212500",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=408690995"
      }
    },
    "1797233463": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222231188",
        "예스24": "https://www.yes24.com/Product/Goods/205554375",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=409706027"
      }
    },
    "1797233852": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222231197",
        "예스24": "https://www.yes24.com/Product/Goods/205555990",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=409708855"
      }
    },
    "1797234179": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222231202",
        "예스24": "https://www.yes24.com/Product/Goods/205557483",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=409707875"
      }
    },
    "1797234640": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222231201",
        "예스24": "https://www.yes24.com/Product/Goods/205562494",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=409707341"
      }
    },
    "1797238026": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222231187",
        "예스24": "https://www.yes24.com/Product/Goods/205540724",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=409712268"
      }
    },
    "1797238310": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222231193",
        "예스24": "https://www.yes24.com/Product/Goods/205559361",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=409706651"
      }
    },
    "1797405115": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222246890",
        "예스24": "https://www.yes24.com/Product/Goods/205977706",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=409872221"
      }
    },
    "1797405395": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1797493875": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1797494199": {
      "off": [
        "교보문고",
        "예스24",
        "알라딘"
      ]
    },
    "1797494771": {
      "urls": {
        "교보문고": "https://product.kyobobook.co.kr/detail/S000222251440",
        "예스24": "https://www.yes24.com/Product/Goods/206455166",
        "알라딘": "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=409970295"
      }
    }
  }
};
