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
      "type": "image",
      "x": 76,
      "y": 60,
      "w": 150,
      "h": 24.5,
      "src": "data:image/png;base64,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"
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
      "type": "polygon",
      "x": 519,
      "y": 254,
      "w": 39,
      "h": 11,
      "color": "#466276",
      "points": [
        [
          0,
          0.05
        ],
        [
          0.24,
          0.43
        ],
        [
          0.5,
          0.61
        ],
        [
          0.76,
          0.43
        ],
        [
          1,
          0.05
        ],
        [
          0.94,
          0.45
        ],
        [
          0.76,
          0.83
        ],
        [
          0.5,
          1
        ],
        [
          0.24,
          0.83
        ],
        [
          0.06,
          0.45
        ]
      ]
    },
    {
      "id": "right-eye",
      "type": "polygon",
      "x": 642,
      "y": 254,
      "w": 39,
      "h": 11,
      "color": "#466276",
      "points": [
        [
          0,
          0.05
        ],
        [
          0.24,
          0.43
        ],
        [
          0.5,
          0.61
        ],
        [
          0.76,
          0.43
        ],
        [
          1,
          0.05
        ],
        [
          0.94,
          0.45
        ],
        [
          0.76,
          0.83
        ],
        [
          0.5,
          1
        ],
        [
          0.24,
          0.83
        ],
        [
          0.06,
          0.45
        ]
      ]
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
      "x": 573,
      "y": 302,
      "w": 54,
      "h": 20,
      "color": "#526C7E",
      "points": [
        [
          0,
          0.292
        ],
        [
          0.0625,
          0.3617447901207659
        ],
        [
          0.125,
          0.4288093270705196
        ],
        [
          0.1875,
          0.4906163583045078
        ],
        [
          0.25,
          0.5447906742741908
        ],
        [
          0.3125,
          0.58925038639816
        ],
        [
          0.375,
          0.622286932872785
        ],
        [
          0.4375,
          0.6426307377441549
        ],
        [
          0.5,
          0.6495
        ],
        [
          0.5625,
          0.6426307377441549
        ],
        [
          0.625,
          0.622286932872785
        ],
        [
          0.6875,
          0.5892503863981601
        ],
        [
          0.75,
          0.5447906742741908
        ],
        [
          0.8125,
          0.4906163583045078
        ],
        [
          0.875,
          0.42880932707051966
        ],
        [
          0.9375,
          0.361744790120766
        ],
        [
          1,
          0.29200000000000004
        ],
        [
          0.9375,
          0.39344696744838686
        ],
        [
          0.875,
          0.4909953848298467
        ],
        [
          0.8125,
          0.5808965211701931
        ],
        [
          0.75,
          0.6596955262170048
        ],
        [
          0.6875,
          0.7243641983973237
        ],
        [
          0.625,
          0.7724173569058692
        ],
        [
          0.5625,
          0.8020083458096798
        ],
        [
          0.5,
          0.812
        ],
        [
          0.4375,
          0.8020083458096798
        ],
        [
          0.375,
          0.7724173569058692
        ],
        [
          0.3125,
          0.7243641983973235
        ],
        [
          0.25,
          0.6596955262170047
        ],
        [
          0.1875,
          0.5808965211701931
        ],
        [
          0.125,
          0.4909953848298467
        ],
        [
          0.0625,
          0.3934469674483867
        ]
      ],
      "animation": {
        "durationMs": 5200,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleX": 1,
            "scaleY": 0.76,
            "opacity": 1
          },
          {
            "t": 380,
            "scaleX": 0.88,
            "scaleY": 1.15,
            "opacity": 1
          },
          {
            "t": 780,
            "scaleX": 1.08,
            "scaleY": 0.58,
            "opacity": 1
          },
          {
            "t": 1200,
            "scaleX": 0.9,
            "scaleY": 1.22,
            "opacity": 1
          },
          {
            "t": 1650,
            "scaleX": 1,
            "scaleY": 0.85,
            "opacity": 1
          },
          {
            "t": 2100,
            "scaleX": 0.86,
            "scaleY": 1.14,
            "opacity": 1
          },
          {
            "t": 2500,
            "scaleX": 1.02,
            "scaleY": 0.72,
            "opacity": 1
          },
          {
            "t": 2780,
            "scaleX": 0.91,
            "scaleY": 0.64,
            "opacity": 1
          },
          {
            "t": 2980,
            "scaleX": 0.87,
            "scaleY": 0.55,
            "opacity": 0
          },
          {
            "t": 3260,
            "scaleX": 0.87,
            "scaleY": 0.55,
            "opacity": 0
          },
          {
            "t": 3480,
            "scaleX": 0.87,
            "scaleY": 0.55,
            "opacity": 0
          },
          {
            "t": 3680,
            "scaleX": 0.91,
            "scaleY": 0.78,
            "opacity": 1
          },
          {
            "t": 4080,
            "scaleX": 1.05,
            "scaleY": 0.69,
            "opacity": 1
          },
          {
            "t": 4600,
            "scaleX": 0.9,
            "scaleY": 1.05,
            "opacity": 1
          },
          {
            "t": 5200,
            "scaleX": 1,
            "scaleY": 0.76,
            "opacity": 1
          }
        ]
      }
    },
    {
      "id": "sleep-open-mouth",
      "type": "ellipse",
      "x": 583,
      "y": 303,
      "w": 34,
      "h": 18,
      "color": "#526C7E",
      "animation": {
        "durationMs": 5200,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleX": 1,
            "scaleY": 0.5,
            "opacity": 0
          },
          {
            "t": 380,
            "scaleX": 1,
            "scaleY": 0.5,
            "opacity": 0
          },
          {
            "t": 780,
            "scaleX": 1,
            "scaleY": 0.5,
            "opacity": 0
          },
          {
            "t": 1200,
            "scaleX": 1,
            "scaleY": 0.5,
            "opacity": 0
          },
          {
            "t": 1650,
            "scaleX": 1,
            "scaleY": 0.5,
            "opacity": 0
          },
          {
            "t": 2100,
            "scaleX": 1,
            "scaleY": 0.5,
            "opacity": 0
          },
          {
            "t": 2500,
            "scaleX": 1,
            "scaleY": 0.5,
            "opacity": 0
          },
          {
            "t": 2780,
            "scaleX": 1,
            "scaleY": 0.5,
            "opacity": 0
          },
          {
            "t": 2980,
            "scaleX": 1,
            "scaleY": 0.62,
            "opacity": 1
          },
          {
            "t": 3260,
            "scaleX": 1,
            "scaleY": 1,
            "opacity": 1
          },
          {
            "t": 3480,
            "scaleX": 1,
            "scaleY": 0.7,
            "opacity": 1
          },
          {
            "t": 3680,
            "scaleX": 1,
            "scaleY": 0.5,
            "opacity": 0
          },
          {
            "t": 4080,
            "scaleX": 1,
            "scaleY": 0.5,
            "opacity": 0
          },
          {
            "t": 4600,
            "scaleX": 1,
            "scaleY": 0.5,
            "opacity": 0
          },
          {
            "t": 5200,
            "scaleX": 1,
            "scaleY": 0.5,
            "opacity": 0
          }
        ]
      }
    },
    {
      "id": "sleep-zzz",
      "type": "text",
      "x": 759,
      "y": 165,
      "w": 92,
      "h": 34,
      "color": "#6C899B",
      "text": "Zzz"
    },
    {
      "id": "headline",
      "type": "text",
      "x": 227,
      "y": 510,
      "w": 746,
      "h": 33,
      "color": "#314D60",
      "text": "音量ボタンかマイクボタンで起こしてください"
    },
    {
      "id": "hint",
      "type": "text",
      "x": 359,
      "y": 563,
      "w": 527,
      "h": 21,
      "color": "#526D7D",
      "text": "起きたら「今日の予定は？」と聞いてみてください"
    },
    {
      "id": "mic-arrow",
      "type": "image",
      "x": 980,
      "y": 470,
      "w": 150,
      "h": 150,
      "src": "data:image/png;base64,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"
    },
    {
      "id": "volume-arrow",
      "type": "image",
      "x": 265,
      "y": 110,
      "w": 150,
      "h": 150,
      "src": "data:image/png;base64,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"
    },
    {
      "id": "volume-label",
      "type": "text",
      "x": 300,
      "y": 94,
      "w": 200,
      "h": 24,
      "color": "#446C89",
      "text": "+/-音量ボタン"
    },
    {
      "id": "mic-label",
      "type": "text",
      "x": 1048,
      "y": 628,
      "w": 140,
      "h": 24,
      "color": "#446C89",
      "text": "マイク"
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
      "type": "image",
      "x": 76,
      "y": 60,
      "w": 150,
      "h": 24.5,
      "src": "data:image/png;base64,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"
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
    }
  ]
};
// Disconnected: face only, no wording, arrows or labels. Connection is
// decided by the host (Faceboard's EventSource: a screen event means
// connected, an error or no screen yet means disconnected).
const faceOnlyIds=new Set(['background','surface','halo','shadow','face','left-eye','right-eye','left-cheek','right-cheek','mouth']);
export const disconnectedBoard={
  schema:2,demo:true,orientation:'landscape',
  objects:idleBoard.objects.filter(object=>faceOnlyIds.has(object.id)).map(object=>{
    if(object.id!=='mouth')return object;
    const {animation,...closed}=object;
    return closed;
  })
};
export function initialBoardForState(state,connected=true) {
  if(!connected)return disconnectedBoard;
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
