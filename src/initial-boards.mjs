// 04A1 confirmed initial-screen design (approved 2026-12-27).
// Board values and wording are used unchanged; state display only, no audio sync.
export const idleBoard = {
  "schema": 2,
  "demo": true,
  "orientation": "landscape",
  "objects": [
    {
      "id": "background",
      "type": "rect",
      "x": 0,
      "y": 0,
      "w": 1200,
      "h": 675,
      "color": "#E4EBEF"
    },
    {
      "id": "surface",
      "type": "rect",
      "x": 36,
      "y": 32,
      "w": 1128,
      "h": 611,
      "color": "#F5F7F8"
    },
    {
      "id": "brand",
      "type": "text",
      "x": 76,
      "y": 62,
      "w": 220,
      "h": 27,
      "color": "#526D7D",
      "text": "Faceboard"
    },
    {
      "id": "state-dot",
      "type": "ellipse",
      "x": 985,
      "y": 72,
      "w": 13,
      "h": 13,
      "color": "#6C899B"
    },
    {
      "id": "state",
      "type": "text",
      "x": 1009,
      "y": 61,
      "w": 130,
      "h": 23,
      "color": "#526D7D",
      "text": "待機中"
    },
    {
      "id": "halo",
      "type": "ellipse",
      "x": 422,
      "y": 115,
      "w": 356,
      "h": 356,
      "color": "#D5E1E8"
    },
    {
      "id": "shadow",
      "type": "ellipse",
      "x": 442,
      "y": 136,
      "w": 316,
      "h": 326,
      "color": "#C9D8E1"
    },
    {
      "id": "face",
      "type": "ellipse",
      "x": 442,
      "y": 125,
      "w": 316,
      "h": 316,
      "color": "#F8FAFA"
    },
    {
      "id": "left-eye",
      "type": "ellipse",
      "x": 523,
      "y": 233,
      "w": 31,
      "h": 48,
      "color": "#466276",
      "animation": {
        "durationMs": 5400,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 1
          },
          {
            "t": 4700,
            "scaleY": 1
          },
          {
            "t": 4780,
            "scaleY": 0.12
          },
          {
            "t": 4900,
            "scaleY": 1
          },
          {
            "t": 5400,
            "scaleY": 1
          }
        ]
      }
    },
    {
      "id": "right-eye",
      "type": "ellipse",
      "x": 646,
      "y": 233,
      "w": 31,
      "h": 48,
      "color": "#466276",
      "animation": {
        "durationMs": 5400,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 1
          },
          {
            "t": 4700,
            "scaleY": 1
          },
          {
            "t": 4780,
            "scaleY": 0.12
          },
          {
            "t": 4900,
            "scaleY": 1
          },
          {
            "t": 5400,
            "scaleY": 1
          }
        ]
      }
    },
    {
      "id": "left-cheek",
      "type": "ellipse",
      "x": 497,
      "y": 295,
      "w": 31,
      "h": 12,
      "color": "#E2D6D6"
    },
    {
      "id": "right-cheek",
      "type": "ellipse",
      "x": 672,
      "y": 295,
      "w": 31,
      "h": 12,
      "color": "#E2D6D6"
    },
    {
      "id": "mouth",
      "type": "polygon",
      "x": 563,
      "y": 296,
      "w": 74,
      "h": 32,
      "color": "#526C7E",
      "points": [
        [
          0,
          0.18
        ],
        [
          0.0625,
          0.28729967710887055
        ],
        [
          0.125,
          0.3904758878007994
        ],
        [
          0.1875,
          0.4855636281607812
        ],
        [
          0.25,
          0.5689087296526012
        ],
        [
          0.3125,
          0.6373082867664
        ],
        [
          0.375,
          0.6881337428812078
        ],
        [
          0.4375,
          0.7194319042217767
        ],
        [
          0.5,
          0.73
        ],
        [
          0.5625,
          0.7194319042217767
        ],
        [
          0.625,
          0.6881337428812078
        ],
        [
          0.6875,
          0.6373082867664001
        ],
        [
          0.75,
          0.5689087296526012
        ],
        [
          0.8125,
          0.4855636281607812
        ],
        [
          0.875,
          0.39047588780079945
        ],
        [
          0.9375,
          0.2872996771088707
        ],
        [
          1,
          0.18000000000000005
        ],
        [
          0.9375,
          0.3360722576129029
        ],
        [
          0.875,
          0.4861467458920719
        ],
        [
          0.8125,
          0.6244561864156817
        ],
        [
          0.75,
          0.7456854249492382
        ],
        [
          0.6875,
          0.8451756898420364
        ],
        [
          0.625,
          0.9191036260090295
        ],
        [
          0.5625,
          0.9646282243225843
        ],
        [
          0.5,
          0.98
        ],
        [
          0.4375,
          0.9646282243225843
        ],
        [
          0.375,
          0.9191036260090295
        ],
        [
          0.3125,
          0.8451756898420362
        ],
        [
          0.25,
          0.745685424949238
        ],
        [
          0.1875,
          0.6244561864156817
        ],
        [
          0.125,
          0.48614674589207185
        ],
        [
          0.0625,
          0.3360722576129026
        ]
      ]
    },
    {
      "id": "headline",
      "type": "text",
      "x": 337,
      "y": 510,
      "w": 571,
      "h": 33,
      "color": "#314D60",
      "text": "マイクボタンを押してください"
    },
    {
      "id": "hint",
      "type": "text",
      "x": 359,
      "y": 563,
      "w": 527,
      "h": 21,
      "color": "#526D7D",
      "text": "押してから「今日の予定は？」と聞いてみてください"
    },
    {
      "id": "mic-arrow",
      "type": "image",
      "x": 980,
      "y": 470,
      "w": 150,
      "h": 150,
      "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAACWCAYAAAA8AXHiAAAb+klEQVR42u19e5RdVZnn7/v2Puc+qkLlAUFQFJVezFRpi/IaVKYSExm0XXY7emtp6/hulITwWApJdJxTt22EAE4PkgTQGW1He/6oa7fTjih0EkIBPlCBVjtlIwLCQgkhkGfdxzl7f9/8cW4llXcFUreqYP/Wun/cVbXuPefs3/19v/19394bCAgICAgICAgICAgICAgICAgImP6g6XENuvedApWBGgPAlt5NR31980f6dPz73t5NWh0cVBC1Pz3gRUQspUqlxmNEmT/Sp729m7QKANWqdOpmkyThkZE+OuA6AvFmHrEqlYqp1Wr+UH/v/0hSxOzZRZ82CQCMj0xU8H0MyyLuT4l5jqpXVTrktRKpKhGxUl1Z/1UUDQCwtghpNjYXeo7bXH7k+J212oCfCPGAGmq1IQEoEG1aEitJGNWqvPnjV84qzzpxISveKCJQyBwGv05VYhCdokAPqRKIFAAbG/WACMwGID4qIRHv9/w/ESFLm57Z7BQvm9nwZvH+cWbzuIrfznHpl4cjXpIkfBfAALAAkGoH1TUQ61BKNTRkagMDfvGyVZ9kEw8S4eVsbB4YRQAoFIB6D1XZjxwi7Ys76oFUAkHH7ktBxExMIDZgZoAYRJx/p8oe4qmXp9jazQq5RxS3ObIPD994xfb9n1elMsQAUKsNSAidHSZWkiRcrVZl8dJr10alrot91oL3zpPmoUVJ93wvKRHGvR8LbsfS4AEKVVKQ6tg15H9Q3p94RAyXtaAiWxX6S8P2JyB6VsB3rL/xit/sG+aHTCBZh4hVqQyZWm3AL1qy6uNxufy/smbdqYKJ8pAyDbEP8aAAETGxIWMtiA0AIGvWPbG5X6Ejhui7JNEdt990WWuPV0wSO39kRGu1WiDZsSeWEkDoX7K6K6Ldj5ONZqvLACKecU9GVZUgexSOYE0U50RThcta/8bGjKinW2dvfsWG8f6s/eN6SROMJkWtll3359ZG33VZSwhkXiTPShUQUqhC2diI2UYQ76De/waE20jpu625u342XK26MRUbHhz07UnJSwrHVEnG8kMkeiYbS+P9zIvhR0iAAcESEYtzkjXrXrJUyZh/b6PCZ8nyj+Jnu37y9kuuq1y4bFlhuFp1INJKZchAlQKxjskYTLVvmnStZyIyICKfZZI16847p6pyGhkz5OlV9y++/IZPLr702lfWagMeRNqfJPalQrBJIZaQ/F5VoOj8QyQiEDN19jvBILLtGcBx3jkhor44Kn4NQusWL7vu8v4l171sHwULHuuozbv2L7nuZRHr70EcQT1NXMFUn7/aqRIbUpEdqqgbY04ScS/g8+gFCZ8qhAiqqjuISIiNA9GtaMnadbdcuUVVaWBggA9XlQiKtXcwtFKpmOG1V21Wwc1Rsciq6o4w1c9f2iaGQhTqFeqhcBN+AY5ADtCdBDwJJq+AU8Dn33GULDn8dU9MxQBDRHNVdRaAl9koThDTg4uWrfo4EWmtVvNt9aKgWBNQrSQZpJGRPtp24mP3xKXu81qNXZ40z07m9MsLOJx7FEABYoZ49wdjo5eP5Y6Ij4b3ChMX0dyx7d8A7CrM6jnbtRp5aPYulxBRGUuSjruWdoI2VzYigoo0lLCNyZysIgp6oc+JABUFyJMx1kYxvMs2OHFX33nT8o3A3qRyINYEyHXfc3O7hd2X2ZhPghhol26IGCICn7WaUG0CUDIRxLuNIHSx4Vgy2Q7Cryb8jQyJ4iK7RvMJIvyJLZTOdVndQ6kHRKepasFGhXLuwQxU8pqitEtK7TJTRsayev8kgN3GRn0uy+SYJndVFSBvCwUrzosCt6Zu51XDa6u7+5PEjqUqArGO4LcA4D9d9rfnibr/rKpvIiYF6AkR+SfW1q9ib7fvANADYDc1s+G11d3H+kr+bMXaOa36zllsotdKmp1KNnqVOPd6NjxHvbyWmHoA9Ji4ABsV0Ni9/Xuk6CMbnao+U+S5ODpg0qsvwINBPSlR3NXNaWN0nfdyxca1KzYBSlBgpue+Jjm2H/1DSpKEAWB839TRYP7IiNZ6ezVpv69Wq4f1V5Urvlx6rhCXzY7dp0oUvZWNWehb6WPEdGlULLGKwGcpRLwQSEDMqr5BIEfMPaqiL+Q5qoo3UcGoSqYqV6//ylXV9oNgzODQ2BHTWKlUzJbeXlrQ7lbIe56AWu8mRXVQ97scnRSCJ4NUOViT30EGr/+iG44vlvkMn6WnkIn+QuEXGBsfRyBoXs75DQHziXmeyv7E2jubpHxaODH1ApmoWIZLm3eIzz64Yc3nnh2rZARizdQflyqSwUG6C+B2IXmfwbxw2bWv8CbuFZ+9j4gWQ2SrLZTPds06AHIAmJhYRVMlPM1sTlHvnRJSJirrxEKmQtXbYtmKSx/2aXbhhptXPjpTyRWIdQiFG2ulXrBfg9+7r1w1q97Q97ONPqben20LJeuyFphYnct+BtV5UaF4WtZqPgbQPGY+br9+s8OGTlXxNioYUfkdvHx03eqrfjQTTX0g1sSMH1fGwvc49bhw2fW9QvwOhf84gXud+P9urV0mzu0E8BDb6M2SpQram6Td02R4hNBoo9iol2bm0vduXPu5H/T3J3Z4eOaQKxDreTyzSmWIa7XKnp74yhVfLj2XpueC+f3lWXM+1dix7Z9AeAsRz1UVyu0WqaqSqj7FbE5S8fsQ7iBZCSEiMjYi79KL1q9e8bWZpFyBWC9IyPKe+LHBvnDZ1Sdkym+A0oVxsfwZ7zJ4l3kQwdjIiMvuAnAGEfXoRIrRqgpitXHMrtm8aP3aFV+bKZ4rEOuYqVhlb90vSfiC57ouUOIbjI36iAhpq3EHiWamUHyXdylUdCeA7iMmX1UVzGJsZHwr/fD6tcu/NRPIFYg1KWEyH/QzL7oomhuf9kUQvVvF3co2vg7Q2Hu3BYpuZi6riIKZKDfuBx8SVVfoPs62RnfdvX718oUAZHwCOhDrJYTxqrJo6ZfmAeZb5Z4576jvfO6PpFBic7KIqDHMItJS1YeZTe+YJxvn5IWtJUDvFp/9s7GFd2eN+nvvvPW//mE6J1FNoMDkYGSkpm0FM9//u0+PvvKNb7kDyt0E7QMwXyHKxhiAUnj5JhtzNgjlvJ66x9QrGSYV3eq9e5RN9DFiPhWg1mvPv+Cnp8SpPD48rEGxXrJpsT2LcbF46ar/xtZ+AUSWQM6lrc+wtR801p6TtZpCB1t4oqomKpB4BxFXt3Gp6NLm329Ys+LDR1ppPlXgMOqd+PmS5knXIbN+zfK/FsnONyZ60qWNjxLh9KhQOidrNfw4Uuk+tSAi8lkqqgJiLvsshYnjgbddct2Hent785bnoFjBe9VqA77/I5fNNt0v/2D5uJ7VjZ3bUiKK24zyTGyIDcRnBx0iVZW41MVZY3Tj+jUr3jYWNaeTmQ/EmkJyvW3pqjcZwzebqHBO1qpnUHBULBvXajRyM29fp+ppv3ESNhFEsvsAehDEr0bJfeAtxcauanVQpwu5QiicAtRqAz5JEr5zzfIHGpm70Kfpz+NidxSXu4x37nZVWW6jQrndXbtP2w8RsXiXQjGPiJeUunveoaO4tFqtSn8yaIJiBYwLi8nseHbPPxLk29lo/b6ou/s2In6VS5uOjbH5yoB9swpsDMSLMGOrKB4Siit3fuXyp4GEgalPQQRiTaMZ46KLv3S2jYu3K2Guz1ppXOqOs2Z9h6ows521D7lUFXkBcjQqlLpcq/md7Pj6Bw7W9hNC4Ut0xji2kJWsPYusnaveoVCeFbssrUH1740tQPff0on2LP7o8i6DiaL3xdu7z6wNDUmS6JSPa1Cs6Wfob4wLxfeLyz7hXdpj49LXRFxJxR9kjaQqkQGYN0Pdd1wmv9h488r/PV4Fg2IFQy9IEj4tm/3ZdMfuP3Xeddti+dvis5L6NqnyHTGxp4WbGMS8XbL0VyL0srhUWvb2S6770HRYbR0Ua3oZLgJIFy390jxm+xjbaJZPU1GoErNhNvAuqxMhAsjmTV7YAdVUSY+LS92FrL77/vXHN85JAEzlOsWgWNPLcGmlMmQ2rPncsypSUegzCnnMRrEh5rr32X3MZjuRoTH/DkIPGT6BiAtZfdRxFJ/xtmdLZ1Wr1SlVrUCs6RcSfV76WXGHNJvfjordr/biN4r4bxkbnQiik1XF7ok2qlARHVvjaIw1pPRJAIpK8FgB49DbuylfjRlFX5e0dS+rPkFkPgSlU9U7PaSlITUuaykzvaf/ohuOrw0MtPu2ArEC2t6oUhnidV+58l+dz35RmDX7I+pdWVx62D55gEi8F1soHh/F8h4AOlXZ+ECs6RoSeysKVaIYa5q7d+4mYp3QjkwEiPcKlb9CkvCC57GleSDWi1q2SJLBQdrwP1Y+qs7dZeMCK1SOzCsyLk2VbXzmgu3dZ7fVzwRiBezB2FYEaunWfCuxiW0iR4CYyLL18l8AYCpMfCDWtJ4hVkQVNGrsBtdqPWIiS5hAaFNSEu8VomcgSbh30yYNxAoYrz26YDAxP/3bzzQU+LaxMUExoXAo3hFZ84b/uK382jxR2tn6YSDWNMdwFQKAhOlbPm2NgskcZGOu8W3MUEVLvL/fRqVfW49+AKgM1SgQK2C8i5ckSWjjTVc94r37qYliUUUKhcs30GUwm3HLxRREKBDRmWz5PIa+pR1XQygM2Bd35eNEIP5RVCibqFAqxF3d1sYxi/hdXtxm2nuQp4I4JeZfZ836WgHd158ktn3GT8dgw7BNf7SPI1ZiWZelzbe5VvNf2PPDILODyZwBQ2+G6okQAZgJKl5E5hCZDxnDs3R7eSOAhxIoV0EdIVhQrBkxO8xXVM956v6f3PHlS88nU7ielMrq3ZVgXE7E56h4am8hCBCVjI1fAehxxkZESr0AcFf/YMfGOxBrhiBJEq7Van7RJdfebC0eN4XiNWxsn4qHzzLZpwNKFeKdApoBLOz1zwBg/tI+DcQKOJjPAik3iA2y+mhTslQBwiF2rCFijojBgF7wH674cmmog0XpQKyZ5bMgpHer904BVoK081oHpB+IGSLyR+/8gyCqzXZWKEk6tqg1EGvG+Kx29jyyP1cVG5e74iguGraWiQ44lIqgCgK6VNyJULzzOTxXyHemCYoVsA/yNuPY/X6rd+myrNn4os/SG8W52xTyK9pv8US+GaDpEZGXsbXzurT46tyrdaYdPaQbZgzyfviGnxvFzG8A4XQAJyl0PimXD3KEn6qqMJtdEP8LYtkMgKpVhFAYsE900yRJePgE1FXkrcXunvNVcRoRZunBt2EmIjJENLtw3Jx3qLfnAtBKpdaRMQ+KNZOCYfv4Frlk1UVpa/epRDhNhU5lw6ep+LMBisa5LKjIM6qyK2vWHzGqxbZbC+mGgH2RJAkBACs+SGquV9GVYPowgd68D6mAsZPwdgB4FqpWmNL8L51pzgqKNYNwVy4EAugzJopOzFoNTwBE3AG98KoKNvY0qCIqdiFrNn8G4P8+n4OvArFeKjYe5MU7pbGc1CEWWIjLVEFZ1mpaIqp38hpDKJy5Zp4m8C9EABOBtcNjHYgVEEJhwJ7Mg1eFgI6Uk1IF5RvlkmpH+96DYs1I8DwbF3jvTPBA0hAx2EREZCK2EYGpEIgVcPBZ4eCgR14H3J416/eB8BQAT2xpvOUiIojITnHuCVX5rctaT6rgd8DeYnYIhQHjCdMmhfk/RLgHoJOJqFfEnU2gM4lotoooiEBMo1B5REH3i/O/bKncBuRLygKxAvZBkiT8/adONoRt3zNx1+niHcQ5BZAqEAGK9r6kYGNOYlM4CcwLbRTD79r2TgA/rFRqXKth0vcoDRuvzRjkRei3XnzNnKLhfwRwCjEXFDgBIvv6J4WAaBRQR2y2EbClRdkHhm9c+Xj75OBJD4fBY80UtcIgAYAxciKxORPAiSrSDdVMD7KIlYgiEDUBfVx8dvfuxtw/IJe00N0QsBcjlXwfB2b7GmOjWQC6iXg2DnaYJoFVtUiEk0xUWAjwp7tbf+zaq3yBWAFtjNX4jMfriRn5gtW9O/kdJHRCRLx6JwAe3l14ajQ/LpjCrDBgL+b35WkCJZyekynf9O+IJtoYRpY9dv9Xv5oNbNtmAPhArIA9xn1ogOSsi5IyAed4nymYbN50dWgBIiUlNlDVkVz1ejs2WQuhcIaAAJ2DUqSqW8X53xLxo0S8Sw+jQAqwZJmo5X8BOpccDcSaIRhrJ9aYzy7NmtNPTKer+FPUe0t6yJSRsDHsXfo0eXc30LnkaCDWDEGtd1O+nV9eyvmGij7JxkYmjktk+KBjSEScrwpTctpqocM5y0CsmYBqNc8/ES7w6h5iYz4vqmtE/EZV3YYDF6xCVLcRKIPgR8MnoJ50cLFqMO8zxLgDhLd/5vouabq/jKNSHwD4Rr0F0NNK2iDQnP30SoiwHcAvlMxqVKuCJAmNfgEH+CuVVP4iLnVvdc36Ld5lP2Rjn+MoeqUx0ckHhEEmZmNfbeLC28GuB9i7UW5QrIAxh5UrgOhfsrX9CuqHlycI9IS47GkQnQyiE/KdugnMxiv0IfFO00ZWN7Z5T6eNOxCK0DMhDOr5F3/xlKItblJoESKGbcREBOdST6AMoGLbZimYUwL+QMS/9ln6jbnPPPD9Wm+vosMngYVQOAPSDJEtnsE26mJjIzKWxWXaJpUh2kOqXChECqr6GmLzbmEu12o1X+lwGAzEmu5BsFaR/iSxkOx8lezrEP2hqm4mY8iwNUD7aLn9ZA4KEZ85gXkQAHprlbDPe8AefjBAarcWXhNFxStV8FGQnqKqD4H4xwp9kojc/qkGhYqJIhLvHxhe/ZmHkiTp2L6jgVgzAP1Je79QNX9OJhIRTyB+nbG2X707S7wvaH4S5j5hjpSUbURQ+geA9K4pGuNArGmKBYAgSZig71Hv8gNyskx8lgmIYjb2BIy1I+/VKyXD1jXqT9eFvwmAhquDPhAroI2Eq9WqLNxe/hNTKJwHIiaFIt8XmfNTVf1BfBN5G8VQkZ/85JYrt1QqFe5ktj0Qa9qjKlCljTcuf9i57B0i7pdxudsSM41z6wfM9FQ1r0kTvgeAOtkmsz9MGMTpp1bAsC7cXj799PPeOQSiJwH9n975x4ioj4hnHbwHS5WYSZzblSld9vjP1+1+fPguBapTchdBsaadac/HxHi8Kyp1LbQ2ukVVh0n1XBH//wD8jsjI+A6/sc1morhIUPnx8NqrNlcqFTNVYTAQa/qlGGgBIP1JYgn0iawxirRZT6EomLjwbmOivxLvXq7qqT0bVIBEFXWAtnnnGlB8I/+sypTeSSDWNEKlUuNqtSrR1sInwZjlndtFRBFUNGvVvWSZMHNpj78iImMtg+GIaMRnzWvWr10xlJ9iMeADsQIAKA0NVeS8T18/n9heo4oToeLzOEdEINNe1jU+/G3xLn0ICi5097xV2fwa6HwnQyBWB8jxfF/9yaAhIi0Z9zEbF2erqCE2sw+1WEJVFYQeMkaZeGPaGP0Ksz6QJAn39lb08N83+QjdDdPJuC/50mmFqLBBvH/FOAIcdoyIDWxcQL0+ev7w2hX3Tpd7CcQ6ZlmChBdtLcxxu1vel4tk4qL6tDmh51tgZZfFFMX+lqhYfm/aHPUEmkgqSNhYqPePKMtiNtHuejM95EzQ1JtamHscs7Ojt990WWsyH0do9DsmnEp4ZKSPts1/7BvFeXPP92nDw7VMZPjI031VArFGsWdm05M2RpWIJppfZBUPVT1FPR4Un3HxEN+pUOWebohzO+pongtg62RuEBKIdUwwiFqN/IIlX7qavf8xsXle3lW8UyI6qiiSn5lDRSJTxOF2jhRBVCihWR/963vXfP6ZSmXI1Go0aTPHEAqPVapgaMjUBgb8oiXX/E1c7v582hjNiMjiqI6uoRcwHodaEk2AqreFonVp6+71q5f3VyoVU6vVJjUdEWaFxwi1gYpUKhUTmfJ1rtl8xNjIqqLd1jLR1wvSiEN/JjOJ96korgCA3t6hsD/WzAEpUMHtN12206u/mI0hkOpUX5WqSFQsGe+yG+5cs/yB/iSx1erkN/6FUHisUwZJYoerVbdo6TW1qNj1vqxZ90dhxo8xqSDGWlKRxwziN87afO9orTYkYUe/GYgFgECVIFguLtvFxuCwW8JMpmoQhK0l7/3y22+6bGdeP+xMYTq0zRxjDA8Pa2Wkz3z/m59+7lVnLdwZF8vv8lkmRNTRH7Gq+rhYtlmz/p07166s9ieJ/cHaSzpWPwyKNRlGvlaRSmXI+OObt2bN0QdsXDCHOKxy0mhFxsC5dCcEy1XzrolOPoNArEkz8sBwteoEdHk7LnUuHCp8XCgZn2WrNty88tGBWt410dEnEEgweciTkAN+0ZJrV8fl8tK0MflGXlXFxgX2WeuBP85rnNc30ufz5fUUztJ5MYXEJEm4pfqFrNXcwtYydJJDUlsZBXT5SLWajlfQQKwXUUgcGemje29euc17WWaMJZ3E3FZu2EvGtVpr7ly9/J4xxZySOw+D38GQuPTaO6JC8YIsbU60e+FoIMQWUNnScK530fzmjmp1UMPyrxcxxhrvxNKl4l1GYDrWuS1VVRvHLOJX3Hvzym15F+nULaYIeawOYHi4qpVKn7nt65965tSzFpq4WF7o3bHLbSnUR4Wicc3m+g3HN66szF8aet5fakZ+ezb36qzVfMhEMR+j3JYSMcS5VGGWolqVXCGnFoFYHTby93/1U5n37lJmpmOR28qLzGXjvbthw5rP/rZTReZg3qerkV9y7VBUKlWyZuN557b2FJm9PGooftO5c5/bPZWGPSjWlIbETQpVYjGX+CzdxsY+fyNPUDaGvPqLb7/psp1TbdgDsaYUVakM1HjdLVdu8d59wUYx6/NImqrmhj1rNmt3rlmxrjI0dTmrQKxpo1oDvjI0ZO5cs3JN1mzeExWKRqH+aGjFxpLP0m0s5hKoUm1gk06newzEmiL0bqq0Sy96uXjv2pkHnRitkNcDvfvCuluu3FIZqDFQlel0f8G8Tw8jvzoudy1NG7s9EZsjhMCcVGn6YHZ8/Zz5IyPaqa7QoFgzJiTmCzAaXbTStZqPmiP6LVViVog4ZfnEcLXq8oUR04tUgVhTHzAUqODH1y/f5b1fzmyI6NDEUoVEhaJxWXbrhptWPlipDJnpkLMKoXCah8TFS675Z1sqvz1rNQ4sUiuErCEVeabp/L+b6iJzUKyZYOR7N6mqUgZd4l22M7dZ++a2lFSNseS9LJsOReYjIRShpwGGh4d1pK/P/OCqTz976pkLuVDqWuyz1GPPVFF9VCgZ12ysu3PtyhVT2WcVFGumGfmBfAHG5hOaN6SN3Q+YuGDzIrUqkyHvsp0ZdImqUm/vJp3u9xOINa2MPDBSraYCuhwKAZFC4W2hyD7LVg2v/dzvpmJhRDDvLwYj395cZPGSVX9nS6WPiEtVvH/4j/Pqr+8bGfHTMWcVFGtGhMRNmiQJiy0s963m02wiIvDF+cKIzq1kDniRph8AYPHSay5btHTVP4wpWXgyAccASpUkifuXrO6GKgXbEhAQMP2nip3aPjsgICAgICAgICAg4CWK/w/4OSpwW3tpAwAAAABJRU5ErkJggg=="
    }
  ]
};
export const speakingBoard = {
  "schema": 2,
  "demo": true,
  "orientation": "landscape",
  "objects": [
    {
      "id": "background",
      "type": "rect",
      "x": 0,
      "y": 0,
      "w": 1200,
      "h": 675,
      "color": "#E4EBEF"
    },
    {
      "id": "surface",
      "type": "rect",
      "x": 36,
      "y": 32,
      "w": 1128,
      "h": 611,
      "color": "#F5F7F8"
    },
    {
      "id": "brand",
      "type": "text",
      "x": 76,
      "y": 62,
      "w": 220,
      "h": 27,
      "color": "#526D7D",
      "text": "Faceboard"
    },
    {
      "id": "state-dot",
      "type": "ellipse",
      "x": 985,
      "y": 72,
      "w": 13,
      "h": 13,
      "color": "#6C899B"
    },
    {
      "id": "state",
      "type": "text",
      "x": 1009,
      "y": 61,
      "w": 130,
      "h": 23,
      "color": "#526D7D",
      "text": "発話中"
    },
    {
      "id": "halo",
      "type": "ellipse",
      "x": 422,
      "y": 115,
      "w": 356,
      "h": 356,
      "color": "#D5E1E8"
    },
    {
      "id": "shadow",
      "type": "ellipse",
      "x": 442,
      "y": 136,
      "w": 316,
      "h": 326,
      "color": "#C9D8E1"
    },
    {
      "id": "face",
      "type": "ellipse",
      "x": 442,
      "y": 125,
      "w": 316,
      "h": 316,
      "color": "#F8FAFA"
    },
    {
      "id": "left-eye",
      "type": "ellipse",
      "x": 523,
      "y": 233,
      "w": 31,
      "h": 48,
      "color": "#466276",
      "animation": {
        "durationMs": 5400,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 1
          },
          {
            "t": 4700,
            "scaleY": 1
          },
          {
            "t": 4780,
            "scaleY": 0.12
          },
          {
            "t": 4900,
            "scaleY": 1
          },
          {
            "t": 5400,
            "scaleY": 1
          }
        ]
      }
    },
    {
      "id": "right-eye",
      "type": "ellipse",
      "x": 646,
      "y": 233,
      "w": 31,
      "h": 48,
      "color": "#466276",
      "animation": {
        "durationMs": 5400,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 1
          },
          {
            "t": 4700,
            "scaleY": 1
          },
          {
            "t": 4780,
            "scaleY": 0.12
          },
          {
            "t": 4900,
            "scaleY": 1
          },
          {
            "t": 5400,
            "scaleY": 1
          }
        ]
      }
    },
    {
      "id": "left-cheek",
      "type": "ellipse",
      "x": 497,
      "y": 295,
      "w": 31,
      "h": 12,
      "color": "#E2D6D6"
    },
    {
      "id": "right-cheek",
      "type": "ellipse",
      "x": 672,
      "y": 295,
      "w": 31,
      "h": 12,
      "color": "#E2D6D6"
    },
    {
      "id": "mouth",
      "type": "ellipse",
      "x": 568,
      "y": 303,
      "w": 64,
      "h": 28,
      "color": "#526C7E",
      "animation": {
        "durationMs": 540,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 0.54,
            "scaleX": 1
          },
          {
            "t": 130,
            "scaleY": 1,
            "scaleX": 0.94
          },
          {
            "t": 280,
            "scaleY": 0.5,
            "scaleX": 1
          },
          {
            "t": 390,
            "scaleY": 0.83,
            "scaleX": 0.96
          },
          {
            "t": 540,
            "scaleY": 0.54,
            "scaleX": 1
          }
        ]
      }
    },
    {
      "id": "voice-0",
      "type": "ellipse",
      "x": 570,
      "y": 468.5,
      "w": 5,
      "h": 9,
      "color": "#6C899B",
      "animation": {
        "durationMs": 650,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 0.6
          },
          {
            "t": 260,
            "scaleY": 1
          },
          {
            "t": 650,
            "scaleY": 0.6
          }
        ]
      }
    },
    {
      "id": "voice-1",
      "type": "ellipse",
      "x": 586,
      "y": 464.5,
      "w": 5,
      "h": 17,
      "color": "#6C899B",
      "animation": {
        "durationMs": 650,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 0.6
          },
          {
            "t": 295,
            "scaleY": 1
          },
          {
            "t": 650,
            "scaleY": 0.6
          }
        ]
      }
    },
    {
      "id": "voice-2",
      "type": "ellipse",
      "x": 602,
      "y": 459.5,
      "w": 5,
      "h": 27,
      "color": "#6C899B",
      "animation": {
        "durationMs": 650,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 0.6
          },
          {
            "t": 330,
            "scaleY": 1
          },
          {
            "t": 650,
            "scaleY": 0.6
          }
        ]
      }
    },
    {
      "id": "voice-3",
      "type": "ellipse",
      "x": 618,
      "y": 464.5,
      "w": 5,
      "h": 17,
      "color": "#6C899B",
      "animation": {
        "durationMs": 650,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 0.6
          },
          {
            "t": 365,
            "scaleY": 1
          },
          {
            "t": 650,
            "scaleY": 0.6
          }
        ]
      }
    },
    {
      "id": "voice-4",
      "type": "ellipse",
      "x": 634,
      "y": 468.5,
      "w": 5,
      "h": 9,
      "color": "#6C899B",
      "animation": {
        "durationMs": 650,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 0.6
          },
          {
            "t": 400,
            "scaleY": 1
          },
          {
            "t": 650,
            "scaleY": 0.6
          }
        ]
      }
    },
    {
      "id": "headline",
      "type": "text",
      "x": 468,
      "y": 510,
      "w": 308,
      "h": 33,
      "color": "#314D60",
      "text": "お話ししています"
    },
    {
      "id": "hint",
      "type": "text",
      "x": 443,
      "y": 563,
      "w": 359,
      "h": 21,
      "color": "#526D7D",
      "text": "そのままお話しください"
    }
  ]
};
export function initialBoardForState(state) {
  return state === 'speaking' ? speakingBoard : idleBoard;
}


// Reuse the approved face without its text or full-screen background.
// Scale the face into a small landscape board with a transparent host.
const avatarIds=new Set(['halo','shadow','face','left-eye','right-eye','left-cheek','right-cheek','mouth']);
export const speakingAvatarBoard={
  schema:2,demo:true,orientation:'landscape',
  objects:speakingBoard.objects.filter(object=>avatarIds.has(object.id)).map(object=>({
    ...object,x:(object.x-600)*1.6+600,y:(object.y-293)*1.6+337.5,w:object.w*1.6,h:object.h*1.6
  }))
};
