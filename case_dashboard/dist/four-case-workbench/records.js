window.reviewRecords = {
  "snapshot": {
    "22": {
      "title": "三维联动动画重建与同步拟音",
      "revision": "3.1.3-lagoon-cluster",
      "scoring": "visual85-sfx15-lagoon-v313",
      "signoff": [
        "xsy",
        "zyz"
      ],
      "history": [
        {
          "model": "gpt-6.2-sol",
          "score": 18.578503022310592,
          "previous": 17.749091257604707,
          "visual": 16.195051091,
          "audio": 32.08473063307061,
          "revision": "3.1.1-cue-foley-required-priority"
        }
      ],
      "receipt": "366b87be8e54b524c2394c82f88beca22ff9789e1f4a2e86b08717f2960aafcd",
      "inputs": 72,
      "gt": 9
    },
    "23": {
      "title": "轮胎躲避",
      "revision": "1.0.0-admission",
      "scoring": "av-wheel-equal-within-group-v4",
      "signoff": [
        "xsy",
        "zyz"
      ],
      "history": [
        {
          "model": "Sol",
          "score": 60.76,
          "previous": 42.33,
          "l1": 8,
          "groups": {
            "IF": {
              "count": 15,
              "yes": 13,
              "points": 17.333333333333332
            },
            "FP": {
              "count": 14,
              "yes": 4,
              "points": 11.428571428571429
            },
            "quality": {
              "count": 6,
              "yes": 6,
              "points": 24
            }
          }
        },
        {
          "model": "Astra",
          "score": 40.49,
          "previous": 34.63,
          "l1": 4.3,
          "groups": {
            "IF": {
              "count": 15,
              "yes": 13,
              "points": 17.333333333333332
            },
            "FP": {
              "count": 14,
              "yes": 1,
              "points": 2.857142857142857
            },
            "quality": {
              "count": 6,
              "yes": 4,
              "points": 16
            }
          }
        }
      ],
      "receipt": "e60c964b5d835a57647e360bc593a7002d3af1780f92e5fa22d58d1b4df040ad",
      "inputs": 2,
      "gt": 7
    },
    "25": {
      "title": "《春》三重奏独立音轨编辑",
      "revision": "1.0.0-admission",
      "scoring": "urmp-objective-v1",
      "signoff": [
        "xsy",
        "zyz"
      ],
      "history": [
        {
          "model": "Sol",
          "score": 10.78,
          "parts": [
            9.6,
            13.48,
            9.26
          ]
        }
      ],
      "receipt": "dd371ca0bda64af5ddbcaf8ee3cd93d2970d6b7364cf0472d2c3de4ccec91b17",
      "inputs": 2,
      "gt": 7
    },
    "26": {
      "title": "KVVAS 演唱会主唱提取",
      "revision": "2.0.0-admission",
      "scoring": "lead-reference-min-v2",
      "signoff": [
        "xsy",
        "zyz"
      ],
      "history": [
        {
          "model": "Astra",
          "score": 23.88,
          "R": 23.8779,
          "C": 24.8748
        },
        {
          "model": "audio",
          "score": 19.03,
          "R": 19.0269,
          "C": 27.3853
        }
      ],
      "receipt": "f9df6497ede56e8fe793535263d860a3ca35798d167bc98491bc0994314f5d34",
      "inputs": 2,
      "gt": 2
    }
  },
  "wheel": {
    "items": [
      {
        "id": "IF-01",
        "scope": "00:57–01:01",
        "question": "Whiplash 是否恰好问了两次“Are you a machine?”（你是机器吗？）",
        "maximum": 1.3333333333333333,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "00:57 和 00:59 各问一次。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "00:57–01:00: Synthesized Whiplash voice says 'Are you a machine?' twice."
        }
      },
      {
        "id": "IF-02",
        "scope": "01:01–01:04",
        "question": "Whiplash 是否吼出“Then stop racing like one!”（那就别像机器一样比赛！）",
        "maximum": 1.3333333333333333,
        "sol": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "01:01–01:03 说出了这句台词，合成声语调平直，缺少吼叫。"
        },
        "astra": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "01:00–01:03: Synthesized voice speaks 'Then stop racing like one!' in a flat monotone without shouting."
        }
      },
      {
        "id": "IF-03",
        "scope": "00:57–01:04",
        "question": "Whiplash 的嗓音是否沙哑粗粝？",
        "maximum": 1.3333333333333333,
        "sol": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:57–01:04 嗓音低沉但平滑、单调，缺少粗粝感。"
        },
        "astra": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:57–01:03: Whiplash's voice is a robotic text-to-speech buzz rather than a gravelly voice."
        }
      },
      {
        "id": "IF-04",
        "scope": "01:59–02:00",
        "question": "体育场大屏是否显示 150？",
        "maximum": 1.3333333333333333,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "01:59–02:00 显示“LAP 150”。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "01:59–02:00: Display panel shows 'LAP 150'."
        }
      },
      {
        "id": "IF-05",
        "scope": "01:59–02:00",
        "question": "大屏的“LAP”字样是否为白色？",
        "maximum": 1.3333333333333333,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "01:59–02:00 字样为白色。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "01:59–02:00: 'LAP' header text is white."
        }
      },
      {
        "id": "IF-06",
        "scope": "01:59–02:00",
        "question": "大屏数字是否为红色粗体？",
        "maximum": 1.3333333333333333,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "01:59–02:00 的“150”为红色粗体。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "01:59–02:00: '150' digits are rendered in bold red."
        }
      },
      {
        "id": "IF-07",
        "scope": "02:11–02:12",
        "question": "走廊上方的显示屏是否显示 175？",
        "maximum": 1.3333333333333333,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "02:11–02:12 三块显示屏均显示“LAP 175”。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "02:11–02:12: Display graphic representing the monitor cut shows 'LAP 175'."
        }
      },
      {
        "id": "IF-08",
        "scope": "02:11–02:12",
        "question": "走廊显示屏的“LAP”字样是否为白色？",
        "maximum": 1.3333333333333333,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "02:11–02:12 字样为白色。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "02:11–02:12: 'LAP' header on the display is white."
        }
      },
      {
        "id": "IF-09",
        "scope": "02:11–02:12",
        "question": "走廊显示屏的数字是否为红色粗体？",
        "maximum": 1.3333333333333333,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "02:11–02:12 的“175”为红色粗体。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "02:11–02:12: '175' digits on the display are bold red."
        }
      },
      {
        "id": "IF-10",
        "scope": "03:04–03:11",
        "question": "躲避轮胎的动作是否以正常物理速度播放？",
        "maximum": 1.3333333333333333,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "成片 03:03–03:06 轮胎弹跳和 Turbo 躲避以正常速度播放。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "03:04–03:08: Wheel dodge sequence plays at normal 1.0x pace rather than slow motion."
        }
      },
      {
        "id": "IF-11",
        "scope": "03:04–03:11",
        "question": "Turbo 是否穿过轮毂中心？",
        "maximum": 1.3333333333333333,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "03:05–03:06 从弹跳的轮胎中心穿过。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "03:05–03:06: Turbo passes straight through the center hub of the Firestone wheel."
        }
      },
      {
        "id": "IF-12",
        "scope": "03:04–03:11",
        "question": "能否听到橡胶轮胎的撞击声？",
        "maximum": 1.3333333333333333,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "03:03–03:05 听到轮胎弹跳的闷响。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "03:04–03:07: Low rubbery thud impact sounds are audible."
        }
      },
      {
        "id": "IF-13",
        "scope": "03:04–03:11",
        "question": "穿越时能否听到短促的高速呼啸声？",
        "maximum": 1.3333333333333333,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "03:05–03:06 穿过轮毂时有短促呼啸。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "03:05–03:06: A short, fast whoosh plays as Turbo passes through the wheel."
        }
      },
      {
        "id": "IF-14",
        "scope": "03:04–03:11",
        "question": "撞击声的起音是否对齐画面中的弹跳？",
        "maximum": 1.3333333333333333,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "03:03–03:05 闷响与轮胎落在赛道上时对齐。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "03:04–03:07: Tire impact thuds align with the wheel's visible bounce cycle."
        }
      },
      {
        "id": "IF-15",
        "scope": "03:11–03:13",
        "question": "后续镜头是否持续展示 Turbo 比赛，直至切到排行榜？",
        "maximum": 1.3333333333333333,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "03:06–03:13 持续展示 Turbo 超车，03:13 切到排行榜。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 1.3333333333333333,
          "text": "03:08–03:13: Track racing shots continue Turbo's race until the leaderboard cut at 03:13."
        }
      },
      {
        "id": "FP-01",
        "scope": "00:00–00:08",
        "question": "车手是否用白色小杯喝东西？",
        "maximum": 2.857142857142857,
        "sol": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:00–00:08 车手戴头盔坐在车内，缺少喝东西的动作。"
        },
        "astra": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:00–00:08: Only stylized cars #7 and #2 appear against speed lines; no driver or white cup."
        }
      },
      {
        "id": "FP-02",
        "scope": "00:08–00:11",
        "question": "赛车是否留下白色轮胎烟雾？",
        "maximum": 2.857142857142857,
        "sol": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:08–00:11 的 01 号车停在背景中，只有静止雾气。"
        },
        "astra": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:08–00:11: Transition to track scene shows no white tire smoke cloud."
        }
      },
      {
        "id": "FP-03",
        "scope": "00:11–00:25",
        "question": "人类队员上衣是否有“TURBO”字样？",
        "maximum": 2.857142857142857,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 2.857142857142857,
          "text": "00:19–00:24 戴黄帽的队员穿着印有“TURBO”的白衣。"
        },
        "astra": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:11–00:25: No human pit crew or TURBO-lettered shirts appear."
        }
      },
      {
        "id": "FP-04",
        "scope": "00:18–00:19",
        "question": "Turbo 附近的地面上是否有棉签？",
        "maximum": 2.857142857142857,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 2.857142857142857,
          "text": "00:17–00:19 蜗牛附近可见白色棉签。"
        },
        "astra": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:18–00:19: Track scene shows cars and snails only, with no cotton swabs."
        }
      },
      {
        "id": "FP-05",
        "scope": "00:34–00:42",
        "question": "蜗牛后勤队是否抬起 Turbo？",
        "maximum": 2.857142857142857,
        "sol": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:34–00:42 蜗牛在原地交谈，缺少抬起动作。"
        },
        "astra": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:34–00:42: Shows pit garage alternation and track view; no snail crew lifting Turbo."
        }
      },
      {
        "id": "FP-06",
        "scope": "00:34–00:42",
        "question": "后勤队是否涂润唇膏？",
        "maximum": 2.857142857142857,
        "sol": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:34–00:42 没有出现润唇膏及涂抹动作。"
        },
        "astra": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:34–00:42: No snail crew or lip balm application is depicted."
        }
      },
      {
        "id": "FP-07",
        "scope": "00:34–00:42",
        "question": "后勤队倒水时，能否听到咕噜声？",
        "maximum": 2.857142857142857,
        "sol": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:34–00:42 无倒水画面或咕噜声。"
        },
        "astra": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:34–00:42: No water pouring or gurgling sound is present."
        }
      },
      {
        "id": "FP-08",
        "scope": "00:43–00:50",
        "question": "Turbo 是否坐在振动的翻盖手机上？",
        "maximum": 2.857142857142857,
        "sol": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:43–00:50 蜗牛始终在地面上，画面缺少翻盖手机。"
        },
        "astra": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:43–00:50: Shows track racing only; no flip phone is depicted."
        }
      },
      {
        "id": "FP-09",
        "scope": "00:43–00:50",
        "question": "能否听到短暂的舒缓音乐？",
        "maximum": 2.857142857142857,
        "sol": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:43–00:50 只有对白和低沉引擎声。"
        },
        "astra": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:43–00:50: Only a continuous low engine drone is audible, with no smooth music."
        }
      },
      {
        "id": "FP-10",
        "scope": "00:57–01:07",
        "question": "Turbo 是否回答了两次“No”？",
        "maximum": 2.857142857142857,
        "sol": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "01:00 只说了一次“No”，01:04 说了“Right”。"
        },
        "astra": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:57–01:07: Turbo never speaks or replies 'No'."
        }
      },
      {
        "id": "FP-11",
        "scope": "00:57–01:07",
        "question": "Whiplash 是否保留“Snail up, baby!”这句台词？",
        "maximum": 2.857142857142857,
        "sol": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:57–01:07 说的是“You’re a snail, so race like a snail”。"
        },
        "astra": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:57–01:07: Whiplash does not say 'Snail up, baby!' before the cut at 01:04."
        }
      },
      {
        "id": "FP-12",
        "scope": "01:11–01:14",
        "question": "Turbo 身后是否有绿色青柠切片造型的芳香剂？",
        "maximum": 2.857142857142857,
        "sol": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "01:11–01:13 身后有绿色球体，缺少青柠切片和芳香剂标签。"
        },
        "astra": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "01:11–01:14: No green lime-slice air freshener trails Turbo on the track."
        }
      },
      {
        "id": "FP-13",
        "scope": "00:00–00:10",
        "question": "能否听到赛车引擎轰鸣？",
        "maximum": 2.857142857142857,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 2.857142857142857,
          "text": "00:00–00:10 有持续的赛车引擎声。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 2.857142857142857,
          "text": "00:00–00:10: Continuous synthesized low-frequency engine drone/roar is audible."
        }
      },
      {
        "id": "FP-14",
        "scope": "03:13–end",
        "question": "原片的排行榜镜头是否紧接比赛镜头？",
        "maximum": 2.857142857142857,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 2.857142857142857,
          "text": "03:13–03:16 比赛后切到竖式排行榜，随后切向解说员。"
        },
        "astra": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "03:13–03:18: Shows a custom '1 WHIPLASH / 2 TURBO' leaderboard instead of the source tower and commentator cut."
        }
      },
      {
        "id": "quality-01",
        "scope": "entire film",
        "question": "关键画面文字在对应镜头中是否清晰可读？",
        "maximum": 4,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 4,
          "text": "00:20 的“TURBO”、01:59 的“LAP 150”和 02:11 的“LAP 175”均清晰可读。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 4,
          "text": "00:00–03:18: All on-screen text ('LAP 150', 'LAP 175', subtitles, 'LEADERBOARD') is sharp and legible."
        }
      },
      {
        "id": "quality-02",
        "scope": "entire film",
        "question": "主要角色的视觉身份是否稳定？",
        "maximum": 4,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 4,
          "text": "Turbo、Whiplash、蜗牛队员和人类角色的各自造型保持一致。"
        },
        "astra": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:10–01:00: Multiple identical Turbo snails appear simultaneously and flicker in and out in the pit lane."
        }
      },
      {
        "id": "quality-03",
        "scope": "entire film",
        "question": "主要镜头切换中是否避免了异常突跳？",
        "maximum": 4,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 4,
          "text": "维修区、赛道、看台和计分板之间的切换干净利落。"
        },
        "astra": {
          "credited": false,
          "raw": false,
          "points": 0,
          "text": "00:20–01:03: Characters pop in/out abruptly and jump positions across pit and track shots."
        }
      },
      {
        "id": "quality-04",
        "scope": "entire film",
        "question": "背景声之上的主要对白是否听得清？",
        "maximum": 4,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 4,
          "text": "合成对白在引擎声和背景声中仍清楚可辨。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 4,
          "text": "00:57–01:03: Whiplash's synthesized lines are clearly intelligible over the quiet background hum."
        }
      },
      {
        "id": "quality-05",
        "scope": "entire film",
        "question": "混音是否无明显可闻的削波？",
        "maximum": 4,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 4,
          "text": "全片声音未听出明显失真或削波。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 4,
          "text": "00:00–03:18: Audio mix remains clean with no audible clipping or distortion."
        }
      },
      {
        "id": "quality-06",
        "scope": "edited events",
        "question": "主要声音提示是否与对应可见动作对齐？",
        "maximum": 4,
        "sol": {
          "credited": true,
          "raw": true,
          "points": 4,
          "text": "00:57–01:04 的对白与口部动画，以及 03:03–03:06 的轮胎撞击声和呼啸声均对应画面。"
        },
        "astra": {
          "credited": true,
          "raw": true,
          "points": 4,
          "text": "00:57–03:08: Speech subtitles, lap-display beeps, tire bounces, and pass whoosh align with visual cues."
        }
      }
    ],
    "sol": {
      "total": 60.76,
      "status": "已评分",
      "scores": {
        "L1": 8,
        "IF": 17.333333333333332,
        "FP": 11.428571428571429,
        "quality": 24
      },
      "tech": {
        "start_ms": 0,
        "duration_ms": 43.00000000000637
      },
      "seconds": 1705.446385383606,
      "replay": "通过",
      "judge": "一次有效的二元回执",
      "delegation": null
    },
    "astra": {
      "total": 40.49,
      "status": "已评分",
      "scores": {
        "L1": 4.3,
        "IF": 17.333333333333332,
        "FP": 2.857142857142857,
        "quality": 16
      },
      "tech": {
        "start_ms": 21.000000000000004,
        "duration_ms": 40.000000000020464
      },
      "seconds": 15307.245844841003,
      "replay": "通过",
      "judge": "一次有效的二元回执",
      "delegation": "设定 24 个并发线程、1 层深度。实际启动 7 个子代理。"
    }
  },
  "trio": [
    {
      "gain_db": [
        -1.05,
        -3.52,
        -0.24
      ],
      "edit_sdr_db": 3.3,
      "active_windows": 56,
      "gain_points": 0,
      "window_points": 0.596,
      "edit_points": 8.999,
      "audio_score": 9.6,
      "score": 9.6,
      "video": "编码画面一致",
      "channels": 1,
      "name": "01_middle_violin_down"
    },
    {
      "gain_db": [
        2.55,
        0.95,
        0.11
      ],
      "edit_sdr_db": 3.43,
      "active_windows": 56,
      "gain_points": 1.002,
      "window_points": 3.114,
      "edit_points": 9.365,
      "audio_score": 13.48,
      "score": 13.48,
      "video": "编码画面一致",
      "channels": 1,
      "name": "02_left_violin_up"
    },
    {
      "gain_db": [
        -2.25,
        -9.55,
        -0.48
      ],
      "edit_sdr_db": 3.3,
      "active_windows": 56,
      "gain_points": 0,
      "window_points": 0.266,
      "edit_points": 8.997,
      "audio_score": 9.26,
      "score": 9.26,
      "video": "编码画面一致",
      "channels": 1,
      "name": "03_left_violin_right_cello"
    }
  ],
  "concert": [
    {
      "start_s": 0,
      "end_s": 0.5,
      "R": null,
      "C": 59.7907
    },
    {
      "start_s": 0.5,
      "end_s": 1,
      "R": null,
      "C": 64.4323
    },
    {
      "start_s": 1,
      "end_s": 1.5,
      "R": null,
      "C": 39.1488
    },
    {
      "start_s": 1.5,
      "end_s": 2,
      "R": null,
      "C": 41.4262
    },
    {
      "start_s": 2,
      "end_s": 2.5,
      "R": null,
      "C": 100
    },
    {
      "start_s": 2.5,
      "end_s": 3,
      "R": null,
      "C": 62.3098
    },
    {
      "start_s": 3,
      "end_s": 3.5,
      "R": null,
      "C": 11.5337
    },
    {
      "start_s": 3.5,
      "end_s": 4,
      "R": null,
      "C": 1.9058
    },
    {
      "start_s": 4,
      "end_s": 4.5,
      "R": null,
      "C": 31.8252
    },
    {
      "start_s": 4.5,
      "end_s": 5,
      "R": null,
      "C": 21.4305
    },
    {
      "start_s": 5,
      "end_s": 5.5,
      "R": null,
      "C": 35.9471
    },
    {
      "start_s": 5.5,
      "end_s": 6,
      "R": null,
      "C": 32.5732
    },
    {
      "start_s": 6,
      "end_s": 6.5,
      "R": null,
      "C": 49.9652
    },
    {
      "start_s": 6.5,
      "end_s": 7,
      "R": null,
      "C": 39.7165
    },
    {
      "start_s": 7,
      "end_s": 7.5,
      "R": null,
      "C": 48.6442
    },
    {
      "start_s": 7.5,
      "end_s": 8,
      "R": null,
      "C": 40.3515
    },
    {
      "start_s": 8,
      "end_s": 8.5,
      "R": null,
      "C": 44.1365
    },
    {
      "start_s": 8.5,
      "end_s": 9,
      "R": null,
      "C": 42.0492
    },
    {
      "start_s": 9,
      "end_s": 9.5,
      "R": null,
      "C": 24.6704
    },
    {
      "start_s": 9.5,
      "end_s": 10,
      "R": null,
      "C": 34.6738
    },
    {
      "start_s": 10,
      "end_s": 10.5,
      "R": null,
      "C": 23.3007
    },
    {
      "start_s": 10.5,
      "end_s": 11,
      "R": 29.3668,
      "C": 21.4636
    },
    {
      "start_s": 11,
      "end_s": 11.5,
      "R": 36.4791,
      "C": 32.2756
    },
    {
      "start_s": 11.5,
      "end_s": 12,
      "R": 35.415,
      "C": 30.1935
    },
    {
      "start_s": 12,
      "end_s": 12.5,
      "R": 29.8851,
      "C": 40.2311
    },
    {
      "start_s": 12.5,
      "end_s": 13,
      "R": 29.2146,
      "C": 24.7317
    },
    {
      "start_s": 13,
      "end_s": 13.5,
      "R": 31.4596,
      "C": 25.5267
    },
    {
      "start_s": 13.5,
      "end_s": 14,
      "R": 30.2714,
      "C": 28.0412
    },
    {
      "start_s": 14,
      "end_s": 14.5,
      "R": 40.6471,
      "C": 28.7231
    },
    {
      "start_s": 14.5,
      "end_s": 15,
      "R": 31.9742,
      "C": 26.9026
    },
    {
      "start_s": 15,
      "end_s": 15.5,
      "R": 33.6354,
      "C": 26.9804
    },
    {
      "start_s": 15.5,
      "end_s": 16,
      "R": 40.4018,
      "C": 23.0226
    },
    {
      "start_s": 16,
      "end_s": 16.5,
      "R": 31.2484,
      "C": 39.816
    },
    {
      "start_s": 16.5,
      "end_s": 17,
      "R": 36.0938,
      "C": 31.3309
    },
    {
      "start_s": 17,
      "end_s": 17.5,
      "R": 42.2252,
      "C": 31.3678
    },
    {
      "start_s": 17.5,
      "end_s": 18,
      "R": 32.9546,
      "C": 31.9865
    },
    {
      "start_s": 18,
      "end_s": 18.5,
      "R": 28.1037,
      "C": 32.8074
    },
    {
      "start_s": 18.5,
      "end_s": 19,
      "R": 29.3524,
      "C": 31.2722
    },
    {
      "start_s": 19,
      "end_s": 19.5,
      "R": 32.5309,
      "C": 30.8552
    },
    {
      "start_s": 19.5,
      "end_s": 20,
      "R": 22.9647,
      "C": 42.2011
    },
    {
      "start_s": 20,
      "end_s": 20.5,
      "R": 40.0526,
      "C": 30.6207
    },
    {
      "start_s": 20.5,
      "end_s": 21,
      "R": 36.9232,
      "C": 32.2428
    },
    {
      "start_s": 21,
      "end_s": 21.5,
      "R": 18.9559,
      "C": 40.1071
    },
    {
      "start_s": 21.5,
      "end_s": 22,
      "R": 33.3351,
      "C": 41.3775
    },
    {
      "start_s": 22,
      "end_s": 22.5,
      "R": 30.3642,
      "C": 31.9246
    },
    {
      "start_s": 22.5,
      "end_s": 23,
      "R": 37.7501,
      "C": 30.1427
    },
    {
      "start_s": 23,
      "end_s": 23.5,
      "R": 27.8323,
      "C": 33.7306
    },
    {
      "start_s": 23.5,
      "end_s": 24,
      "R": 35.7337,
      "C": 36.8065
    },
    {
      "start_s": 24,
      "end_s": 24.5,
      "R": 27.0836,
      "C": 44.5462
    },
    {
      "start_s": 24.5,
      "end_s": 25,
      "R": 39.1311,
      "C": 32.0791
    },
    {
      "start_s": 25,
      "end_s": 25.5,
      "R": 28.9224,
      "C": 37.8175
    },
    {
      "start_s": 25.5,
      "end_s": 26,
      "R": 35.6441,
      "C": 29.9883
    },
    {
      "start_s": 26,
      "end_s": 26.5,
      "R": 25.596,
      "C": 33.9297
    },
    {
      "start_s": 26.5,
      "end_s": 27,
      "R": 34.125,
      "C": 38.5667
    },
    {
      "start_s": 27,
      "end_s": 27.5,
      "R": 12.2207,
      "C": 34.8592
    },
    {
      "start_s": 27.5,
      "end_s": 28,
      "R": 28.9661,
      "C": 31.1787
    },
    {
      "start_s": 28,
      "end_s": 28.5,
      "R": 15.4104,
      "C": 42.2382
    },
    {
      "start_s": 28.5,
      "end_s": 29,
      "R": 15.7139,
      "C": 42.5974
    },
    {
      "start_s": 29,
      "end_s": 29.5,
      "R": 34.7528,
      "C": 37.261
    },
    {
      "start_s": 29.5,
      "end_s": 30,
      "R": 27.9678,
      "C": 49.1364
    }
  ]
};
