window.KBA={};
/* Data gerak dari CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu, dana NSF EIA-0196217; bebas dipakai).
   Diringkas menjadi satu siklus langkah, 48 titik, 0 = tumit kiri mendarat. */
KBA.GERAK={"gatot":{"T":1.083,"v":1.36,"duty":0.64,"langkah":0.737,"py":[-0.016,-0.027,-0.033,-0.033,-0.03,-0.027,-0.024,-0.02,-0.015,-0.008,0.0,0.007,0.011,0.013,0.013,0.012,0.011,0.008,0.006,0.003,0.001,-0.0,-0.003,-0.006,-0.009,-0.013,-0.015,-0.017,-0.017,-0.016,-0.014,-0.01,-0.004,0.004,0.011,0.017,0.022,0.026,0.028,0.028,0.026,0.022,0.02,0.019,0.02,0.018,0.011,-0.001],"px":[-0.012,-0.011,-0.01,-0.007,-0.005,-0.002,0.001,0.005,0.008,0.011,0.013,0.015,0.017,0.018,0.019,0.02,0.02,0.02,0.019,0.018,0.017,0.017,0.016,0.014,0.012,0.01,0.008,0.006,0.004,0.001,-0.002,-0.006,-0.009,-0.012,-0.014,-0.016,-0.017,-0.018,-0.019,-0.019,-0.019,-0.019,-0.018,-0.017,-0.016,-0.015,-0.014,-0.013],"pr":[[0.012,-0.119,-0.115],[0.012,-0.115,-0.12],[0.013,-0.108,-0.118],[0.011,-0.1,-0.108],[0.006,-0.092,-0.091],[-0.001,-0.085,-0.067],[-0.006,-0.08,-0.038],[-0.008,-0.079,-0.007],[-0.007,-0.081,0.022],[-0.007,-0.084,0.043],[-0.007,-0.084,0.052],[-0.008,-0.08,0.051],[-0.009,-0.069,0.043],[-0.008,-0.052,0.037],[-0.006,-0.032,0.036],[-0.005,-0.012,0.041],[-0.006,0.007,0.051],[-0.007,0.026,0.061],[-0.005,0.043,0.068],[0.0,0.06,0.073],[0.007,0.076,0.08],[0.013,0.09,0.088],[0.017,0.102,0.098],[0.018,0.111,0.106],[0.018,0.115,0.111],[0.019,0.115,0.113],[0.018,0.109,0.111],[0.014,0.099,0.105],[0.007,0.088,0.092],[-0.001,0.079,0.069],[-0.008,0.074,0.038],[-0.012,0.075,0.003],[-0.012,0.081,-0.028],[-0.011,0.088,-0.048],[-0.011,0.091,-0.055],[-0.012,0.088,-0.051],[-0.012,0.077,-0.043],[-0.01,0.059,-0.037],[-0.009,0.038,-0.035],[-0.008,0.016,-0.039],[-0.009,-0.004,-0.046],[-0.009,-0.022,-0.053],[-0.007,-0.04,-0.061],[-0.002,-0.059,-0.068],[0.005,-0.08,-0.076],[0.01,-0.099,-0.085],[0.012,-0.113,-0.095],[0.012,-0.119,-0.106]],"cr":[[-0.007,0.159,0.087],[-0.003,0.161,0.086],[-0.002,0.162,0.078],[-0.001,0.164,0.063],[-0.0,0.166,0.043],[0.003,0.167,0.018],[0.007,0.167,-0.012],[0.012,0.165,-0.044],[0.016,0.16,-0.072],[0.017,0.151,-0.091],[0.016,0.135,-0.097],[0.012,0.112,-0.09],[0.008,0.082,-0.075],[0.003,0.05,-0.059],[-0.0,0.018,-0.049],[-0.002,-0.011,-0.046],[-0.002,-0.036,-0.05],[-0.001,-0.059,-0.055],[0.001,-0.079,-0.058],[0.001,-0.097,-0.06],[0.0,-0.113,-0.063],[-0.002,-0.128,-0.068],[-0.004,-0.142,-0.074],[-0.007,-0.153,-0.078],[-0.008,-0.162,-0.079],[-0.009,-0.166,-0.076],[-0.009,-0.167,-0.07],[-0.009,-0.165,-0.061],[-0.007,-0.164,-0.046],[-0.004,-0.164,-0.022],[0.001,-0.167,0.009],[0.006,-0.17,0.044],[0.011,-0.17,0.075],[0.014,-0.163,0.094],[0.014,-0.147,0.098],[0.011,-0.121,0.09],[0.006,-0.088,0.074],[0.001,-0.052,0.059],[-0.003,-0.015,0.048],[-0.005,0.017,0.044],[-0.005,0.043,0.044],[-0.004,0.065,0.047],[-0.005,0.085,0.051],[-0.008,0.103,0.055],[-0.012,0.121,0.061],[-0.014,0.137,0.068],[-0.014,0.149,0.076],[-0.011,0.156,0.083]],"hr":[[-0.036,-0.029,0.004],[-0.064,-0.033,0.006],[-0.076,-0.039,0.009],[-0.074,-0.048,0.013],[-0.063,-0.055,0.016],[-0.055,-0.06,0.016],[-0.052,-0.062,0.013],[-0.052,-0.059,0.008],[-0.051,-0.051,0.002],[-0.045,-0.039,-0.004],[-0.034,-0.023,-0.009],[-0.022,-0.006,-0.014],[-0.012,0.008,-0.018],[-0.002,0.017,-0.021],[0.008,0.023,-0.023],[0.017,0.026,-0.024],[0.022,0.028,-0.023],[0.021,0.03,-0.021],[0.015,0.032,-0.018],[0.006,0.032,-0.015],[-0.003,0.031,-0.013],[-0.008,0.031,-0.01],[-0.011,0.032,-0.008],[-0.012,0.034,-0.006],[-0.014,0.036,-0.006],[-0.015,0.039,-0.008],[-0.014,0.043,-0.012],[-0.011,0.048,-0.017],[-0.007,0.055,-0.019],[-0.001,0.062,-0.019],[0.004,0.067,-0.015],[0.008,0.067,-0.009],[0.011,0.059,-0.003],[0.015,0.046,0.003],[0.018,0.028,0.008],[0.024,0.01,0.012],[0.034,-0.006,0.016],[0.047,-0.02,0.02],[0.06,-0.031,0.024],[0.067,-0.037,0.026],[0.067,-0.04,0.026],[0.061,-0.041,0.025],[0.054,-0.04,0.023],[0.051,-0.038,0.02],[0.05,-0.036,0.017],[0.045,-0.034,0.013],[0.028,-0.031,0.009],[-0.002,-0.029,0.006]],"fp":[-0.579,-0.522,-0.398,-0.244,-0.121,-0.061,-0.04,-0.03,-0.024,-0.027,-0.029,-0.023,-0.016,-0.012,-0.008,-0.002,0.004,0.014,0.03,0.047,0.061,0.078,0.106,0.144,0.19,0.251,0.33,0.426,0.554,0.73,0.926,1.058,1.073,1.009,0.945,0.907,0.861,0.783,0.684,0.576,0.446,0.295,0.138,-0.019,-0.187,-0.357,-0.493,-0.569],"ah":[0.026,0.009,0.003,0.002,0.001,-0.0,0.002,0.003,0.002,0.002,0.003,0.003,0.003,0.005,0.006,0.005,0.007,0.009,0.01,0.011,0.012,0.015,0.019,0.025,0.034,0.042,0.051,0.062,0.074,0.085,0.102,0.127,0.151,0.171,0.184,0.191,0.188,0.177,0.162,0.142,0.117,0.092,0.071,0.051,0.037,0.036,0.044,0.043],"sh":[-0.347,-0.357,-0.361,-0.36,-0.354,-0.345,-0.33,-0.311,-0.288,-0.263,-0.234,-0.202,-0.164,-0.122,-0.078,-0.034,0.007,0.05,0.097,0.149,0.201,0.247,0.283,0.308,0.322,0.328,0.324,0.308,0.28,0.245,0.209,0.179,0.157,0.139,0.12,0.097,0.069,0.037,0.001,-0.039,-0.082,-0.128,-0.171,-0.211,-0.246,-0.277,-0.305,-0.329],"el":[0.316,0.286,0.251,0.214,0.182,0.161,0.154,0.159,0.172,0.19,0.209,0.229,0.25,0.275,0.308,0.35,0.402,0.458,0.513,0.562,0.605,0.643,0.681,0.719,0.755,0.784,0.804,0.817,0.826,0.829,0.824,0.805,0.77,0.722,0.668,0.615,0.57,0.535,0.507,0.488,0.475,0.466,0.456,0.441,0.421,0.396,0.37,0.343]},"erwin":{"T":1.119,"v":1.29,"duty":0.64,"langkah":0.719,"py":[-0.008,-0.009,-0.009,-0.009,-0.007,-0.006,-0.003,-0.0,0.003,0.006,0.01,0.012,0.014,0.015,0.014,0.012,0.009,0.007,0.005,0.003,0.002,-0.0,-0.002,-0.005,-0.008,-0.011,-0.013,-0.013,-0.012,-0.009,-0.006,-0.003,0.0,0.003,0.005,0.007,0.008,0.008,0.007,0.005,0.003,0.001,-0.001,-0.003,-0.004,-0.005,-0.006,-0.007],"px":[-0.011,-0.008,-0.004,-0.001,0.002,0.005,0.009,0.012,0.015,0.017,0.018,0.02,0.02,0.021,0.022,0.022,0.021,0.021,0.02,0.019,0.019,0.018,0.016,0.014,0.012,0.009,0.005,0.002,-0.001,-0.005,-0.009,-0.012,-0.015,-0.017,-0.019,-0.02,-0.02,-0.021,-0.021,-0.022,-0.022,-0.021,-0.021,-0.02,-0.019,-0.018,-0.017,-0.014],"pr":[[0.033,-0.044,-0.094],[0.034,-0.048,-0.088],[0.031,-0.046,-0.079],[0.026,-0.042,-0.069],[0.02,-0.036,-0.057],[0.013,-0.032,-0.043],[0.007,-0.03,-0.026],[0.002,-0.029,-0.008],[-0.003,-0.027,0.011],[-0.008,-0.025,0.028],[-0.012,-0.021,0.039],[-0.016,-0.017,0.045],[-0.018,-0.014,0.047],[-0.02,-0.011,0.049],[-0.02,-0.008,0.052],[-0.019,-0.004,0.058],[-0.017,-0.0,0.065],[-0.015,0.004,0.071],[-0.011,0.008,0.077],[-0.005,0.011,0.08],[0.003,0.014,0.083],[0.012,0.018,0.087],[0.019,0.023,0.091],[0.025,0.031,0.095],[0.027,0.039,0.097],[0.027,0.044,0.093],[0.024,0.044,0.083],[0.018,0.038,0.07],[0.012,0.03,0.056],[0.006,0.024,0.042],[-0.001,0.022,0.027],[-0.006,0.024,0.012],[-0.011,0.027,-0.005],[-0.016,0.03,-0.022],[-0.02,0.029,-0.037],[-0.024,0.025,-0.047],[-0.026,0.021,-0.051],[-0.027,0.017,-0.052],[-0.026,0.013,-0.053],[-0.024,0.009,-0.057],[-0.022,0.004,-0.064],[-0.019,-0.001,-0.072],[-0.014,-0.006,-0.079],[-0.007,-0.01,-0.084],[0.003,-0.014,-0.088],[0.013,-0.02,-0.092],[0.023,-0.028,-0.095],[0.03,-0.037,-0.096]],"cr":[[-0.01,0.118,0.068],[-0.009,0.119,0.062],[-0.007,0.117,0.053],[-0.005,0.114,0.043],[-0.006,0.112,0.031],[-0.007,0.109,0.017],[-0.009,0.104,0.001],[-0.008,0.097,-0.016],[-0.004,0.086,-0.032],[0.002,0.072,-0.045],[0.007,0.057,-0.052],[0.009,0.042,-0.054],[0.009,0.029,-0.053],[0.008,0.015,-0.05],[0.007,0.0,-0.05],[0.006,-0.015,-0.051],[0.006,-0.03,-0.055],[0.007,-0.044,-0.058],[0.007,-0.056,-0.061],[0.005,-0.067,-0.063],[0.002,-0.076,-0.063],[-0.004,-0.085,-0.065],[-0.01,-0.096,-0.067],[-0.016,-0.106,-0.069],[-0.018,-0.114,-0.07],[-0.018,-0.119,-0.066],[-0.015,-0.12,-0.057],[-0.012,-0.117,-0.045],[-0.012,-0.112,-0.031],[-0.014,-0.107,-0.017],[-0.016,-0.104,-0.004],[-0.014,-0.1,0.009],[-0.008,-0.093,0.023],[0.0,-0.083,0.036],[0.008,-0.068,0.047],[0.013,-0.051,0.054],[0.015,-0.034,0.055],[0.014,-0.018,0.053],[0.013,-0.001,0.051],[0.013,0.015,0.052],[0.015,0.031,0.056],[0.017,0.046,0.061],[0.017,0.06,0.066],[0.016,0.073,0.07],[0.011,0.085,0.071],[0.005,0.096,0.072],[-0.002,0.106,0.072],[-0.008,0.114,0.071]],"hr":[[-0.012,-0.023,0.008],[0.004,-0.024,0.015],[0.009,-0.026,0.02],[0.009,-0.029,0.022],[0.012,-0.031,0.024],[0.02,-0.033,0.026],[0.031,-0.033,0.029],[0.037,-0.03,0.031],[0.035,-0.025,0.03],[0.029,-0.018,0.026],[0.026,-0.013,0.02],[0.03,-0.009,0.015],[0.038,-0.006,0.011],[0.046,-0.003,0.008],[0.048,0.002,0.005],[0.043,0.007,0.002],[0.035,0.012,-0.001],[0.027,0.015,-0.004],[0.018,0.016,-0.005],[0.007,0.016,-0.006],[-0.004,0.017,-0.007],[-0.013,0.019,-0.009],[-0.019,0.021,-0.011],[-0.021,0.022,-0.011],[-0.023,0.022,-0.011],[-0.027,0.023,-0.011],[-0.032,0.025,-0.013],[-0.032,0.03,-0.016],[-0.023,0.035,-0.02],[-0.009,0.038,-0.022],[0.003,0.039,-0.022],[0.006,0.036,-0.022],[0.0,0.031,-0.021],[-0.009,0.023,-0.02],[-0.014,0.014,-0.018],[-0.01,0.005,-0.014],[-0.003,-0.002,-0.01],[0.003,-0.006,-0.006],[0.003,-0.008,-0.004],[-0.001,-0.009,-0.003],[-0.007,-0.009,-0.003],[-0.012,-0.012,-0.001],[-0.021,-0.015,0.0],[-0.035,-0.018,0.0],[-0.049,-0.02,-0.001],[-0.057,-0.021,-0.002],[-0.051,-0.022,-0.002],[-0.033,-0.022,0.002]],"fp":[-0.529,-0.496,-0.4,-0.3,-0.212,-0.14,-0.098,-0.076,-0.053,-0.033,-0.027,-0.023,-0.012,-0.007,-0.007,-0.0,0.009,0.008,0.007,0.018,0.03,0.034,0.048,0.075,0.103,0.144,0.216,0.312,0.428,0.6,0.821,0.994,1.053,1.046,1.044,1.029,0.958,0.848,0.732,0.605,0.462,0.324,0.201,0.087,-0.02,-0.136,-0.288,-0.446],"ah":[0.011,0.008,0.002,-0.0,0.0,0.001,0.001,0.002,0.004,0.005,0.006,0.006,0.007,0.007,0.008,0.008,0.009,0.009,0.009,0.01,0.011,0.013,0.015,0.018,0.024,0.031,0.043,0.058,0.077,0.096,0.115,0.133,0.151,0.167,0.178,0.182,0.178,0.167,0.15,0.13,0.107,0.082,0.059,0.039,0.022,0.011,0.007,0.009],"sh":[-0.101,-0.106,-0.109,-0.109,-0.108,-0.11,-0.113,-0.115,-0.112,-0.103,-0.091,-0.077,-0.063,-0.05,-0.037,-0.023,-0.008,0.008,0.027,0.047,0.069,0.089,0.104,0.112,0.114,0.113,0.111,0.106,0.096,0.078,0.058,0.039,0.027,0.021,0.018,0.012,0.002,-0.011,-0.024,-0.036,-0.047,-0.057,-0.066,-0.074,-0.08,-0.084,-0.088,-0.094],"el":[0.468,0.459,0.445,0.426,0.406,0.391,0.383,0.383,0.387,0.389,0.39,0.393,0.399,0.411,0.427,0.446,0.467,0.488,0.507,0.523,0.535,0.544,0.551,0.56,0.569,0.576,0.576,0.57,0.561,0.553,0.548,0.545,0.54,0.532,0.521,0.511,0.504,0.502,0.502,0.503,0.506,0.51,0.514,0.516,0.511,0.501,0.489,0.478]},"umum":{"T":1.171,"v":1.09,"duty":0.64,"langkah":0.639,"py":[-0.01,-0.01,-0.01,-0.01,-0.008,-0.005,-0.001,0.003,0.007,0.01,0.013,0.015,0.015,0.015,0.012,0.009,0.006,0.003,0.002,0.001,-0.0,-0.002,-0.005,-0.008,-0.011,-0.013,-0.015,-0.014,-0.012,-0.008,-0.004,0.0,0.004,0.007,0.01,0.011,0.012,0.011,0.008,0.005,0.002,-0.001,-0.002,-0.003,-0.005,-0.007,-0.008,-0.009],"px":[-0.012,-0.009,-0.006,-0.003,-0.0,0.003,0.006,0.01,0.012,0.015,0.017,0.019,0.02,0.021,0.021,0.022,0.022,0.021,0.021,0.02,0.019,0.018,0.016,0.015,0.013,0.01,0.007,0.004,0.001,-0.003,-0.006,-0.009,-0.012,-0.015,-0.017,-0.019,-0.02,-0.021,-0.022,-0.022,-0.022,-0.022,-0.021,-0.021,-0.02,-0.019,-0.017,-0.015],"pr":[[0.026,-0.045,-0.093],[0.025,-0.048,-0.091],[0.021,-0.051,-0.085],[0.017,-0.052,-0.074],[0.013,-0.051,-0.06],[0.009,-0.048,-0.045],[0.005,-0.043,-0.029],[0.001,-0.037,-0.014],[-0.005,-0.033,0.001],[-0.011,-0.032,0.016],[-0.016,-0.032,0.03],[-0.02,-0.032,0.04],[-0.023,-0.028,0.048],[-0.024,-0.018,0.052],[-0.025,-0.006,0.057],[-0.024,0.006,0.062],[-0.022,0.016,0.069],[-0.019,0.023,0.077],[-0.013,0.029,0.082],[-0.006,0.034,0.085],[0.003,0.04,0.085],[0.012,0.044,0.086],[0.02,0.047,0.089],[0.024,0.048,0.093],[0.026,0.05,0.097],[0.025,0.052,0.097],[0.023,0.055,0.09],[0.02,0.056,0.078],[0.018,0.054,0.062],[0.015,0.048,0.045],[0.011,0.042,0.029],[0.006,0.037,0.014],[-0.0,0.035,-0.001],[-0.006,0.034,-0.017],[-0.011,0.033,-0.03],[-0.015,0.028,-0.041],[-0.018,0.02,-0.049],[-0.021,0.011,-0.053],[-0.022,-0.0,-0.058],[-0.022,-0.011,-0.064],[-0.021,-0.02,-0.071],[-0.018,-0.028,-0.079],[-0.013,-0.034,-0.084],[-0.006,-0.036,-0.087],[0.003,-0.037,-0.088],[0.011,-0.038,-0.089],[0.019,-0.039,-0.09],[0.024,-0.042,-0.092]],"cr":[[-0.018,0.11,0.067],[-0.016,0.115,0.068],[-0.013,0.12,0.063],[-0.011,0.123,0.052],[-0.013,0.125,0.037],[-0.016,0.125,0.02],[-0.017,0.12,0.004],[-0.015,0.112,-0.011],[-0.008,0.103,-0.023],[0.002,0.093,-0.034],[0.01,0.082,-0.044],[0.016,0.07,-0.051],[0.018,0.054,-0.055],[0.019,0.033,-0.056],[0.019,0.011,-0.058],[0.019,-0.011,-0.06],[0.017,-0.03,-0.064],[0.015,-0.046,-0.068],[0.011,-0.059,-0.071],[0.006,-0.071,-0.07],[0.0,-0.081,-0.068],[-0.006,-0.09,-0.066],[-0.012,-0.097,-0.067],[-0.015,-0.104,-0.069],[-0.014,-0.113,-0.072],[-0.011,-0.121,-0.071],[-0.008,-0.129,-0.064],[-0.009,-0.133,-0.051],[-0.014,-0.132,-0.034],[-0.018,-0.128,-0.016],[-0.02,-0.122,0.001],[-0.016,-0.115,0.016],[-0.008,-0.108,0.028],[0.001,-0.098,0.038],[0.009,-0.084,0.047],[0.014,-0.067,0.053],[0.017,-0.047,0.056],[0.019,-0.026,0.057],[0.02,-0.005,0.057],[0.021,0.016,0.059],[0.019,0.036,0.062],[0.016,0.054,0.066],[0.012,0.068,0.069],[0.007,0.077,0.069],[0.002,0.083,0.066],[-0.004,0.089,0.063],[-0.011,0.096,0.063],[-0.016,0.103,0.064]],"hr":[[-0.017,-0.016,0.006],[-0.017,-0.019,0.004],[-0.017,-0.021,0.003],[-0.013,-0.024,0.005],[-0.006,-0.026,0.009],[0.004,-0.029,0.013],[0.013,-0.031,0.017],[0.017,-0.031,0.018],[0.014,-0.028,0.017],[0.008,-0.024,0.014],[0.003,-0.017,0.009],[0.003,-0.009,0.004],[0.009,-0.002,0.0],[0.015,0.003,-0.003],[0.021,0.007,-0.005],[0.023,0.009,-0.007],[0.022,0.009,-0.009],[0.019,0.01,-0.01],[0.015,0.01,-0.011],[0.01,0.01,-0.01],[0.004,0.01,-0.01],[-0.001,0.01,-0.009],[-0.007,0.011,-0.008],[-0.013,0.013,-0.009],[-0.019,0.017,-0.009],[-0.024,0.02,-0.009],[-0.026,0.023,-0.009],[-0.021,0.024,-0.01],[-0.01,0.025,-0.012],[0.002,0.026,-0.015],[0.011,0.027,-0.017],[0.013,0.028,-0.017],[0.008,0.027,-0.015],[0.001,0.023,-0.011],[-0.004,0.016,-0.006],[-0.004,0.009,-0.002],[-0.001,0.002,0.001],[0.003,-0.003,0.004],[0.005,-0.005,0.006],[0.006,-0.006,0.008],[0.005,-0.007,0.01],[0.004,-0.008,0.011],[0.001,-0.009,0.01],[-0.004,-0.009,0.01],[-0.01,-0.01,0.011],[-0.015,-0.01,0.011],[-0.017,-0.011,0.011],[-0.017,-0.013,0.009]],"fp":[-0.448,-0.413,-0.344,-0.264,-0.186,-0.126,-0.091,-0.066,-0.04,-0.02,-0.013,-0.01,-0.005,-0.002,-0.002,-0.0,0.004,0.007,0.01,0.016,0.024,0.032,0.044,0.064,0.089,0.123,0.173,0.244,0.341,0.476,0.651,0.834,0.966,1.018,1.005,0.959,0.89,0.795,0.674,0.54,0.405,0.27,0.146,0.041,-0.057,-0.174,-0.309,-0.415],"ah":[0.011,0.009,0.004,0.0,0.0,0.001,0.001,0.001,0.002,0.003,0.003,0.004,0.005,0.005,0.005,0.005,0.005,0.006,0.006,0.007,0.007,0.009,0.01,0.013,0.016,0.022,0.031,0.042,0.057,0.075,0.094,0.111,0.129,0.145,0.157,0.161,0.157,0.147,0.131,0.111,0.089,0.067,0.045,0.028,0.017,0.009,0.007,0.009],"sh":[-0.094,-0.094,-0.096,-0.101,-0.108,-0.116,-0.121,-0.123,-0.121,-0.115,-0.105,-0.092,-0.075,-0.057,-0.038,-0.019,-0.0,0.019,0.038,0.056,0.073,0.088,0.1,0.109,0.116,0.12,0.12,0.114,0.102,0.085,0.066,0.049,0.033,0.021,0.012,0.004,-0.004,-0.014,-0.025,-0.037,-0.049,-0.059,-0.069,-0.077,-0.084,-0.09,-0.093,-0.094],"el":[0.436,0.422,0.411,0.402,0.395,0.388,0.386,0.39,0.399,0.41,0.419,0.425,0.428,0.433,0.44,0.449,0.459,0.47,0.483,0.5,0.518,0.536,0.551,0.561,0.569,0.576,0.581,0.584,0.583,0.579,0.575,0.573,0.573,0.573,0.569,0.561,0.552,0.545,0.541,0.538,0.533,0.526,0.517,0.508,0.498,0.486,0.471,0.453]},"lari":{"T":0.742,"v":3.54,"duty":0.36,"langkah":1.312,"py":[0.039,0.03,0.022,0.015,0.006,-0.005,-0.017,-0.029,-0.038,-0.044,-0.046,-0.044,-0.04,-0.034,-0.026,-0.018,-0.009,-0.0,0.008,0.015,0.021,0.025,0.025,0.023,0.019,0.014,0.007,-0.002,-0.012,-0.022,-0.031,-0.036,-0.038,-0.038,-0.035,-0.031,-0.023,-0.012,0.0,0.012,0.022,0.03,0.038,0.046,0.053,0.056,0.054,0.048],"px":[-0.0,-0.002,-0.003,-0.004,-0.003,-0.002,-0.001,-0.0,0.0,0.0,0.0,0.001,0.001,0.001,-0.0,-0.002,-0.003,-0.004,-0.004,-0.004,-0.003,-0.003,-0.002,-0.001,0.0,0.001,0.002,0.002,0.002,0.002,0.002,0.002,0.002,0.002,0.001,-0.001,-0.001,-0.0,0.001,0.003,0.004,0.004,0.004,0.003,0.002,0.002,0.001,0.001],"pr":[[0.04,-0.011,-0.128],[0.044,-0.02,-0.128],[0.04,-0.017,-0.111],[0.028,-0.003,-0.086],[0.009,0.015,-0.06],[-0.009,0.034,-0.038],[-0.022,0.052,-0.017],[-0.026,0.064,0.005],[-0.024,0.066,0.03],[-0.02,0.056,0.052],[-0.017,0.042,0.065],[-0.013,0.035,0.068],[-0.009,0.044,0.067],[-0.003,0.064,0.069],[0.003,0.082,0.076],[0.005,0.084,0.083],[0.004,0.064,0.083],[0.002,0.034,0.075],[0.003,0.009,0.065],[0.007,0.0,0.062],[0.012,0.002,0.069],[0.015,0.004,0.081],[0.015,-0.002,0.091],[0.013,-0.014,0.094],[0.009,-0.026,0.089],[0.004,-0.031,0.084],[-0.004,-0.032,0.078],[-0.015,-0.037,0.07],[-0.029,-0.05,0.053],[-0.042,-0.065,0.027],[-0.049,-0.069,-0.002],[-0.048,-0.058,-0.024],[-0.041,-0.036,-0.036],[-0.032,-0.017,-0.038],[-0.024,-0.012,-0.04],[-0.019,-0.022,-0.047],[-0.016,-0.038,-0.058],[-0.012,-0.05,-0.068],[-0.006,-0.055,-0.07],[0.002,-0.054,-0.065],[0.011,-0.049,-0.056],[0.02,-0.04,-0.049],[0.028,-0.024,-0.046],[0.033,-0.001,-0.047],[0.034,0.02,-0.054],[0.033,0.03,-0.068],[0.032,0.024,-0.09],[0.035,0.007,-0.113]],"cr":[[-0.055,0.177,0.089],[-0.032,0.198,0.07],[-0.017,0.2,0.041],[-0.005,0.181,0.013],[0.01,0.146,-0.007],[0.029,0.105,-0.02],[0.051,0.066,-0.031],[0.071,0.04,-0.049],[0.086,0.028,-0.074],[0.093,0.025,-0.099],[0.092,0.019,-0.116],[0.08,-0.003,-0.12],[0.06,-0.048,-0.117],[0.035,-0.104,-0.113],[0.013,-0.152,-0.112],[0.001,-0.176,-0.112],[-0.002,-0.173,-0.106],[-0.003,-0.157,-0.093],[-0.01,-0.146,-0.076],[-0.026,-0.15,-0.063],[-0.044,-0.162,-0.059],[-0.054,-0.172,-0.062],[-0.051,-0.169,-0.066],[-0.037,-0.156,-0.066],[-0.022,-0.144,-0.059],[-0.012,-0.136,-0.05],[-0.007,-0.13,-0.039],[-0.001,-0.115,-0.024],[0.012,-0.09,-0.002],[0.03,-0.062,0.026],[0.047,-0.045,0.056],[0.058,-0.045,0.08],[0.061,-0.056,0.095],[0.059,-0.06,0.102],[0.055,-0.043,0.106],[0.048,-0.004,0.111],[0.036,0.047,0.116],[0.018,0.093,0.117],[-0.001,0.126,0.11],[-0.019,0.145,0.094],[-0.032,0.155,0.074],[-0.046,0.158,0.056],[-0.065,0.151,0.044],[-0.088,0.136,0.043],[-0.109,0.12,0.051],[-0.117,0.112,0.066],[-0.107,0.122,0.083],[-0.083,0.147,0.093]],"hr":[[-0.03,-0.106,0.045],[-0.067,-0.122,0.061],[-0.077,-0.128,0.07],[-0.061,-0.12,0.068],[-0.037,-0.102,0.059],[-0.022,-0.082,0.048],[-0.028,-0.072,0.042],[-0.049,-0.074,0.043],[-0.075,-0.083,0.05],[-0.091,-0.088,0.057],[-0.088,-0.078,0.059],[-0.069,-0.051,0.055],[-0.039,-0.015,0.044],[-0.008,0.019,0.028],[0.016,0.043,0.013],[0.031,0.057,-0.001],[0.038,0.067,-0.011],[0.043,0.078,-0.018],[0.052,0.09,-0.023],[0.066,0.102,-0.027],[0.079,0.108,-0.03],[0.082,0.109,-0.031],[0.069,0.106,-0.03],[0.043,0.103,-0.029],[0.014,0.101,-0.029],[-0.003,0.098,-0.032],[-0.002,0.092,-0.036],[0.012,0.083,-0.042],[0.027,0.074,-0.048],[0.029,0.071,-0.055],[0.015,0.074,-0.062],[-0.011,0.081,-0.069],[-0.039,0.084,-0.073],[-0.057,0.077,-0.072],[-0.061,0.059,-0.065],[-0.052,0.032,-0.053],[-0.036,0.004,-0.038],[-0.02,-0.02,-0.023],[-0.008,-0.038,-0.01],[-0.0,-0.05,0.002],[0.006,-0.058,0.012],[0.018,-0.064,0.02],[0.04,-0.07,0.025],[0.068,-0.073,0.024],[0.091,-0.074,0.02],[0.095,-0.075,0.016],[0.071,-0.079,0.018],[0.024,-0.09,0.028]],"fp":[-0.197,-0.221,-0.171,-0.11,-0.08,-0.066,-0.038,-0.003,0.024,0.047,0.077,0.117,0.167,0.24,0.341,0.463,0.606,0.779,0.954,1.065,1.074,1.021,0.964,0.914,0.847,0.755,0.659,0.578,0.518,0.47,0.428,0.403,0.42,0.491,0.598,0.73,0.888,1.034,1.083,0.991,0.815,0.642,0.491,0.344,0.208,0.102,0.007,-0.102],"ah":[0.059,0.043,0.032,0.021,0.008,0.001,-0.0,0.002,0.002,0.002,0.006,0.013,0.023,0.037,0.055,0.073,0.09,0.108,0.127,0.15,0.174,0.2,0.229,0.258,0.287,0.313,0.335,0.355,0.374,0.389,0.396,0.394,0.385,0.374,0.36,0.339,0.312,0.285,0.257,0.228,0.197,0.169,0.145,0.124,0.107,0.098,0.091,0.078],"sh":[-0.573,-0.53,-0.492,-0.456,-0.413,-0.354,-0.276,-0.183,-0.088,-0.001,0.067,0.112,0.136,0.148,0.156,0.164,0.169,0.167,0.155,0.137,0.117,0.099,0.082,0.058,0.026,-0.015,-0.056,-0.092,-0.122,-0.15,-0.182,-0.22,-0.26,-0.298,-0.331,-0.363,-0.396,-0.432,-0.467,-0.499,-0.526,-0.555,-0.588,-0.624,-0.653,-0.665,-0.652,-0.618],"el":[1.646,1.617,1.607,1.621,1.649,1.677,1.697,1.709,1.72,1.735,1.758,1.788,1.823,1.86,1.897,1.931,1.959,1.982,2.002,2.02,2.035,2.041,2.029,1.999,1.956,1.906,1.857,1.808,1.757,1.706,1.657,1.617,1.59,1.574,1.567,1.567,1.572,1.584,1.601,1.618,1.629,1.637,1.647,1.664,1.687,1.704,1.703,1.681]}};

/* gerak.js: jalan dan lari dari rekaman gerak manusia, telapak terkunci di tanah (IK), langkah menyesuaikan jalur.
   rencana=KBA.rencanaLangkah(c,{FPS,N,pos,hd,gaya,langkah}); KBA.jalan(c,rencana,i); rencana.bunyi = waktu tumit mendarat */
(function(){
const K=window.KBA,T=THREE,PI=Math.PI,cl=(x,a,b)=>Math.min(b,Math.max(a,x)),ss=u=>{u=cl(u,0,1);return u*u*(3-2*u)},wr=a=>{while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a};
const tab=(A,p)=>{const n=A.length;p=((p%1)+1)%1*n;const i=Math.floor(p),u=p-i,a=A[i%n],b=A[(i+1)%n];return Array.isArray(a)?a.map((v,k)=>v+(b[k]-v)*u):a+(b-a)*u};
/* jalur dibuat halus: mulai dan berhenti tidak mendadak */
K.haluskanJalur=function(P,w){const n=P.length;let A=P;for(let k=0;k<2;k++){const B=[];for(let i=0;i<n;i++){let x=0,z=0;for(let j=-w;j<=w;j++){const q=A[cl(i+j,0,n-1)];x+=q[0];z+=q[1]}B.push([x/(2*w+1),z/(2*w+1)])}A=B}return A};
/* ukuran kaki dan arah tulang pada pose diam, dalam ruang model */
function ukur(c){if(c.uk)return c.uk;const sc=c.sc,inv=new T.Matrix4(),B=c.bones,simpan={};
  for(const n in B)if(c.rest[n]){simpan[n]=[B[n].quaternion.clone(),B[n].position.clone()];B[n].quaternion.copy(c.rest[n].L);B[n].position.copy(c.rest[n].P)}
  c.root.updateMatrixWorld(true);inv.copy(sc.matrixWorld).invert();const p=n=>B[n].getWorldPosition(new T.Vector3()).applyMatrix4(inv),u={S:sc.scale.clone(),sisi:{}};
  for(const s of ['l','r']){const h=p('thigh_'+s),k=p('calf_'+s),a=p('foot_'+s),b=p('ball_'+s),m={h,k,a,b,L1:h.distanceTo(k),L2:k.distanceTo(a)};
    for(const n of ['thigh_','calf_','foot_'])m['q'+n]=c.rest[n+s].Pm.clone().multiply(c.rest[n+s].L);u.sisi[s]=m}
  u.lantai=-sc.position.y/sc.scale.y;const l=u.sisi.l;u.ha=(l.a.y-u.lantai)*u.S.y;u.bf=(l.b.z-l.a.z)*u.S.z;u.bh=(l.b.y-u.lantai)*u.S.y;u.lb=Math.abs(l.a.x)*u.S.x;u.kaki=(l.L1+l.L2)*u.S.y;u.naik=lb=>{const L=(l.L1+l.L2)*(1-.015/(u.S.z*u.S.z)),dx=Math.abs(l.h.x)-lb/u.S.x;return (Math.sqrt(L*L-dx*dx)-(l.h.y-l.a.y))*u.S.y};u.lbJ=Math.min(.095,u.lb*.6);u.lbD=Math.min(.13,u.lb*.85);
  for(const n in simpan){B[n].quaternion.copy(simpan[n][0]);B[n].position.copy(simpan[n][1])}c.root.updateMatrixWorld(true);return c.uk=u}
K.rencanaLangkah=function(c,o){
  const {FPS,N,pos,hd}=o,u=ukur(c),G=K.GERAK,S=[0];for(let i=1;i<N;i++)S.push(S[i-1]+Math.hypot(pos[i][0]-pos[i-1][0],pos[i][1]-pos[i-1][1]));
  const at=(A,t)=>{const f=cl(t*FPS,0,N-1),i=Math.floor(f),j=Math.min(N-1,i+1),w=f-i;return Array.isArray(A[0])?[A[i][0]+(A[j][0]-A[i][0])*w,A[i][1]+(A[j][1]-A[i][1])*w]:A[i]+(A[j]-A[i])*w};
  const seg=[];let a=-1;for(let i=1;i<N;i++){const m=S[i]-S[i-1]>.0025;if(m&&a<0)a=i-1;if((!m||i===N-1)&&a>=0){if(S[i]-S[a]>.12)seg.push([a,i]);a=-1}}
  const lbJalan=Math.min(.095,u.lb*.6),lbDiam=Math.min(.13,u.lb*.85);
  const tapak=(t,sisi,lb,maju)=>{const p=at(pos,t),h=at(hd,t),q=sisi*lb;return {x:p[0]+Math.cos(h)*q+Math.sin(h)*(maju||0),z:p[1]-Math.sin(h)*q+Math.cos(h)*(maju||0),yaw:h}};
  /* tiap kaki: daftar tumpuan {mulai,lepas,x,z,yaw,gaya} */
  const kaki=[[],[]],darat=[],si=[1,-1];for(const f of [0,1])kaki[f].push({mulai:-9,...tapak(0,si[f],lbDiam,f?.03:-.02),g:null});
  const ganti=(f,lepas,mulai,tp,g,L)=>{const F=kaki[f],e=F[F.length-1];lepas=Math.max(lepas,e.mulai+.06);mulai=Math.max(mulai,lepas+.16);e.lepas=lepas;F.push({mulai,...tp,g,L});darat.push({t:mulai,f,g,L})};
  const diam=(t0,t1)=>{/* putar badan di tempat: angkat kaki satu per satu */
    let t=t0;while(t<t1){const h=at(hd,t),e=kaki[0][kaki[0].length-1];if(Math.abs(wr(h-e.yaw))>.42){const kn=wr(h-e.yaw)>0?0:1;let q=t;for(const f of [kn,1-kn]){const tb=Math.min(q+.34,N/FPS);const hh=at(hd,Math.min(tb+.35,N/FPS)),p=at(pos,tb),w=si[f]*lbDiam;ganti(f,q,tb,{x:p[0]+Math.cos(hh)*w,z:p[1]-Math.sin(hh)*w,yaw:hh},'putar',.15);q=tb+.04}t=q+.1}else t+=1/FPS}};
  let akhir=0;const amt=new Float32Array(N),lari=new Float32Array(N);
  for(const [i0,i1] of seg){const t0=i0/FPS,t1=i1/FPS,J=S[i1]-S[i0];if(t0>akhir)diam(akhir,t0);
    let vm=0;for(let i=i0+1;i<=i1;i++)vm=Math.max(vm,(S[i]-S[i-1])*FPS);const ln=vm>1.9,g=ln?'lari':(o.gaya||'umum'),M=G[g];
    const Lk=(o.langkah||1)*(ln?.36*vm+.05:.30+.30*vm)*u.kaki/.84,n=Math.max(1,Math.round(J/Lk)),L=J/n;
    const inv=s=>{s=cl(s,0,J)+S[i0];let lo=i0,hi=i1;while(hi-lo>1){const m=(lo+hi)>>1;if(S[m]<s)lo=m;else hi=m}return (lo+(s-S[lo])/Math.max(1e-6,S[hi]-S[lo]))/FPS};
    const dep=ln?.32:.58,blk=ln?.40:.70;let f=o.kakiAwal||0;/* tumpuan ke-k ada di jarak k*L */
    for(let k=1;k<=n+1;k++){const sk=Math.min(k,n)*L,sebelum=(k-2)*L+blk*L;let lepas=k===1?t0:inv(Math.max(0,sebelum)),mulai=inv(sk-dep*L);
      if(k>=n){mulai=k===n?Math.max(mulai,inv(J-.45*L)):Math.max(t1-.12,lepas+.36)}
      const pj=(k>=n)?lbDiam:lbJalan,tb=k>=n?t1:inv(sk),tp=tapak(tb,si[f],pj,k>=n?(f?.03:-.02):.02);ganti(f,lepas,mulai,tp,g,L);f=1-f}
    for(let i=0;i<N;i++){const t=i/FPS;if(t>=t0-.3&&t<=t1+.4){const v=(i?(S[i]-S[i-1])*FPS:0),w=cl(v/(ln?2.2:.75),0,1);amt[i]=Math.max(amt[i],ss(w));if(ln)lari[i]=ss((t-t0)/.5)}}
    akhir=t1+.3}
  diam(akhir,N/FPS);
  darat.sort((p,q)=>p.t-q.t);
  /* fase badan: tumit kiri = 0, kanan = .5 */
  const fase=new Float32Array(N);{let k=0,ac=0,A=[];for(const d of darat){if(d.g==='putar')continue;const ph=d.f?.5:0;let q=Math.floor(ac)+ph;while(q<=ac+1e-6)q+=1;if(!A.length)q=ph+1;A.push([d.t,q]);ac=q}
    for(let i=0;i<N;i++){const t=i/FPS;while(k<A.length&&A[k][0]<=t)k++;if(!A.length)continue;const p=A[Math.max(0,k-1)],q=A[Math.min(A.length-1,k)];if(k===0)fase[i]=q[1]-Math.min(.5,(q[0]-t)/1.0);else if(p===q)fase[i]=p[1]+Math.min(.5,(t-p[0])/1.0);else fase[i]=p[1]+(q[1]-p[1])*Math.min(1,(t-p[0])/Math.min(q[0]-p[0],.9))}}
  /* posisi pergelangan kaki tiap frame */
  const putar=(e,th)=>{const s=Math.sin(th),k=Math.cos(th);let z,y;if(th>0){const dz=-u.bf/u.S.z,dy=(u.ha-u.bh)/u.S.y;z=u.bf+(dz*k+dy*s)*u.S.z;y=u.bh+(dy*k-dz*s)*u.S.y}else{const dz=.045,dy=u.ha;z=-.045+dz*k+dy*s;y=dy*k-dz*s}return {x:e.x+Math.sin(e.yaw)*z,z:e.z+Math.cos(e.yaw)*z,y}};
  const FK=[[],[]];for(const f of [0,1]){let k=0;const F=kaki[f];for(let i=0;i<N;i++){const t=i/FPS;while(k<F.length-1&&F[k+1].mulai<=t)k++;const e=F[k],n=F[k+1];
    const M=q=>G[q&&q!=='putar'?q:'umum'],kP=q=>q.g==='putar'||!q.g?.3:cl((q.L||.5)/.62,.45,1.1);
    const thT=(q,w)=>{/* sudut telapak saat menumpu, w 0..1 */const m=M(q.g),nx=F[F.indexOf(q)+1];let a=tab(m.fp,w*m.duty);const kk=w<.4?kP(q):(nx?kP(nx):0);if(!nx&&w>.4)a=0;return a*(w>.15&&w<.4?0.3:1)*kk};
    const wS=q=>q.lepas===undefined?Math.min(.3,(t-q.mulai)*1.2):cl(q.mulai<-1?1-Math.min(1,(q.lepas-t)/.3)*.7:(t-q.mulai)/(q.lepas-q.mulai),0,1);
    let R;if(!n||t<=e.lepas){let w=wS(e);const lama=(e.lepas===undefined?99:e.lepas)-Math.max(e.mulai,-1);if(lama>1.1&&e.lepas!==undefined&&e.mulai>-1)w=t-e.mulai<.4?(t-e.mulai)*.75:e.lepas-t<.3?1-(e.lepas-t)/.3*.7:.3;const th=thT(e,w);R={...putar(e,th),th,yaw:e.yaw,napak:1}}
    else{const q=(t-e.lepas)/(n.mulai-e.lepas),m=M(n.g),p=m.duty+(1-m.duty)*q,A=putar(e,thT(e,1)),B=putar(n,thT(n,0));let th=tab(m.fp,Math.min(.9999,p))*kP(n);const e0=thT(e,1),e1=thT(n,0),r0=tab(m.fp,m.duty)*kP(n),r1=tab(m.fp,.9999)*kP(n);th+=(e0-r0)*(1-ss(q*2))+(e1-r1)*ss(q*2-1);
      const h0=tab(m.ah,m.duty),h1=tab(m.ah,.9999),bump=Math.max(0,tab(m.ah,Math.min(.9999,p))-(h0+(h1-h0)*q))*(n.g==='putar'?.35:cl((n.L||.5)/m.langkah,.55,1.15));
      const mu=n.g==='lari'?ss(q)*.75+q*.25:ss(q)*.8+q*.2;R={x:A.x+(B.x-A.x)*mu,z:A.z+(B.z-A.z)*mu,y:A.y+(B.y-A.y)*q+bump+.012*Math.sin(PI*q),th,yaw:e.yaw+wr(n.yaw-e.yaw)*ss(q),napak:0};R.y=Math.max(R.y,u.ha+Math.max(0,Math.sin(th)*(u.bf+.05))*.55-.01)}
    FK[f].push(R)}}
  return {FK,fase,amt,lari,pos,hd,gaya:o.gaya||'umum',bunyi:darat.map(d=>({t:+d.t.toFixed(3),v:d.g==='lari'?1:d.g==='putar'?.3:.7,f:d.f,g:d.g})),kaki,FPS}};
const q1=new T.Quaternion(),m1=new T.Matrix4(),qm=(o,sc)=>{const q=new T.Quaternion();let p=o;const ch=[];while(p&&p!==sc){ch.unshift(p);p=p.parent}for(const n of ch)q.multiply(n.quaternion);return q};
const basis=(a,b)=>{const x=a.clone().normalize(),z=b.clone().addScaledVector(x,-b.dot(x)).normalize(),y=new T.Vector3().crossVectors(z,x);return new T.Quaternion().setFromRotationMatrix(m1.makeBasis(x,y,z))};
const BADAN=['spine_01','spine_02','spine_03','neck_01','head','clavicle_l','clavicle_r','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r'];
/* panggil sesudah pose diam dan gestur; mencampur gerak jalan ke badan lalu mengunci kaki */
K.jalan=function(c,R,i,o){o=o||{};const u=ukur(c),B=c.bones,w=R.amt[i],rn=R.lari[i],t=i/R.FPS,G=K.GERAK,J=G[R.gaya],L=G.lari,p=R.fase[i],mx=(k,q)=>{const a=tab(J[k],q),b=tab(L[k],q);return Array.isArray(a)?a.map((v,j)=>v+(b[j]-v)*rn):a+(b-a)*rn};
  const bk=o.bungkuk||0,diam={};for(const n of BADAN)diam[n]=B[n]&&B[n].quaternion.clone();
  const pr=mx('pr',p),cr=mx('cr',p),hr=mx('hr',p),ay=o.ayun===undefined?1:o.ayun;
  for(const n of ['spine_01','spine_02','spine_03'])c.rot(n,cr[0]/3+(.03+.11*rn+bk)/3,cr[1]/3,cr[2]/3);
  c.rot('neck_01',hr[0]*.4-bk*.35-.05*rn,hr[1]*.45,hr[2]*.4);c.rot('head',hr[0]*.4-bk*.4-.05*rn,hr[1]*.45,hr[2]*.4);
  for(const [s,g,d] of [['l',1,0],['r',-1,.5]]){const sh=mx('sh',p+d),el=mx('el',p+d);c.rot('clavicle_'+s,0,0,-.02*g);c.rot('upperarm_'+s,-(sh-.02)*(ay*(1-rn)+rn),0,.05*g*rn);c.rot('lowerarm_'+s,-Math.max(.08,(el-.15*(1-rn))*(.55+.45*ay)),0,0)}
  for(const n of BADAN)if(B[n]){q1.copy(B[n].quaternion);B[n].quaternion.copy(diam[n]).slerp(q1,w)}
  /* panggul: goyang halus saat diam, naik turun saat jalan */
  const nd=c.name.length*1.7,id=1-w,rp=c.rest.pelvis,dy=(mx('py',p)+u.naik(u.lbJ)-(.022+.03*rn)/u.S.z)*w+id*(u.naik(u.lbD)-.002+.002*Math.sin(t*1.5+nd)),dx=mx('px',p)*w+id*.016*Math.sin(t*.55+nd);
  c.rot('pelvis',pr[0]*w+.02*w+.05*rn*w,pr[1]*w+id*.02*Math.sin(t*.4+nd),pr[2]*w+id*.018*Math.sin(t*.55+nd));
  const gs=new T.Vector3(dx/u.S.x,(dy-(o.jongkok||0))/u.S.y,0),qi=rp.Pm.clone().invert();B.pelvis.position.copy(rp.P).add(gs.applyQuaternion(qi));
  c.root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(c.sc.matrixWorld).invert(),hd=c.root.rotation.y;
  const tar=[0,1].map(f=>{const k=R.FK[f][i];return new T.Vector3(k.x,k.y,k.z).applyMatrix4(inv)}),hip=()=>['l','r'].map(s=>B['thigh_'+s].getWorldPosition(new T.Vector3()).applyMatrix4(inv));
  let H=hip(),tr=0;for(const f of [0,1]){const s=f?'r':'l',m=u.sisi[s],mxL=(m.L1+m.L2)*(1-.004/u.S.z),ho=Math.hypot(tar[f].x-H[f].x,tar[f].z-H[f].z),yM=tar[f].y+Math.sqrt(Math.max(.01,mxL*mxL-ho*ho));tr=Math.max(tr,H[f].y-yM)}
  if(tr>0){B.pelvis.position.add(new T.Vector3(0,-Math.min(tr,.13),0).applyQuaternion(qi));c.root.updateMatrixWorld(true);H=hip()}
  const pq=qm(B.pelvis,c.sc);
  for(const f of [0,1]){const s=f?'r':'l',m=u.sisi[s],k=R.FK[f][i],yw=wr(k.yaw-hd),h=H[f],A=tar[f],D=A.clone().sub(h),d=cl(D.length(),.2,(m.L1+m.L2)*.9985);D.normalize();
    const pole=new T.Vector3(Math.sin(yw*.6)+(f?-.10:.10),0,Math.cos(yw*.6)),pp=pole.clone().addScaledVector(D,-pole.dot(D)).normalize(),ca=(m.L1*m.L1+d*d-m.L2*m.L2)/(2*m.L1*d),a=m.L1*cl(ca,-1,1),hh=Math.sqrt(Math.max(0,m.L1*m.L1-a*a)),kn=h.clone().addScaledVector(D,a).addScaledVector(pp,hh),an=h.clone().addScaledVector(D,d);
    const zz=new T.Vector3(0,0,1),qt=basis(kn.clone().sub(h),pp).multiply(basis(m.k.clone().sub(m.h),zz).invert()).multiply(m.qthigh_),qc=basis(an.clone().sub(kn),pp).multiply(basis(m.a.clone().sub(m.k),zz).invert()).multiply(m.qcalf_);
    const qf=new T.Quaternion().setFromEuler(new T.Euler(k.th,yw,0,'YXZ')).multiply(m.qfoot_);
    B['thigh_'+s].quaternion.copy(pq).invert().multiply(qt);B['calf_'+s].quaternion.copy(qt).invert().multiply(qc);B['foot_'+s].quaternion.copy(qc).invert().multiply(qf);
    c.rot('ball_'+s,k.th>0?-Math.min(.75,k.th*(k.napak?1:.5)):0,0,0)}
};
})();

const T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(41,1,.04,60),renderer=new T.WebGLRenderer({antialias:true}),main=document.querySelector('main')
main.prepend(renderer.domElement);renderer.outputEncoding=T.sRGBEncoding
function resize(){let x=main.clientWidth,y=main.clientHeight;renderer.setPixelRatio(Math.min(devicePixelRatio,1.2));renderer.setSize(x,y,false);cam.aspect=x/y;cam.updateProjectionMatrix()}
resize();window.onresize=resize
scene.background=new T.Color(0x224449);scene.fog=new T.FogExp2(0x224449,.11)
const sky=new T.HemisphereLight(0xc9eeff,0x826958,1.1),lamp=new T.PointLight(0xffac57,2.5,6),rim=new T.DirectionalLight(0xa7edff,1.8)
lamp.position.set(-1.6,2,1.2);rim.position.set(3,4,-4);scene.add(lamp,sky,rim)
const cube=new T.BoxGeometry(),orb=new T.SphereGeometry(1,12,9),hut=new T.Group(),grave=new T.Group()
scene.add(hut,grave)
function part(parent,color,x,y,z,u,v,d,geo=cube,glow=false){
let o=new T.Mesh(geo,glow?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color}));o.position.set(x,y,z);o.scale.set(u,v,d);parent.add(o);return o}
part(scene,0x273932,0,-.1,-5,40,.2,35)
part(scene,0x645749,0,.002,-6,2.5,.004,22)
part(scene,0xffe6aa,1.15,3.45,-6,.48,.48,.48,orb,true).material.fog=false
for(let j=0;j<36;j++){
let x=(j%2?1:-1)*(1.9+Math.random()*5),z=1-Math.random()*16
part(scene,0x251d1b,x,2,z,.24,5,.24).rotation.z=Math.sin(j)*.14
part(scene,0x102f24,x,4,z,1.9,1.5,1.8,orb)
part(scene,0x355640,x,.17,z,.6,.35,.6,orb)}
for(let j=0;j<8;j++){
let x=(j%2?1:-1)*1.35,z=-j*1.45-1
part(scene,0x271c12,x,.71,z,.09,1.42,.09)
part(scene,0xffbf69,x,1.47,z,.21,.36,.21,cube,true)
part(scene,0x251810,x,1.68,z,.34,.08,.34)
part(grave,0x686966,x*.66,.33,z,.32,.66,.18).rotation.z=.09*Math.cos(j)}
part(hut,0x713d28,0,1.45,-3,8,3,.5)
for(let x of [-2.3,0,2.3]){
part(hut,0x201910,x,1,-2.7,1.5,2.3,.2)
for(let k=-2;k<=2;k++)part(hut,0xffab51,x+k*.25,1.6,-2.57,.21,.73,.04,cube,true)}
part(hut,0x281a18,0,3,-3,9,.25,3).rotation.x=-.28
part(grave,0x33241e,-1.72,2,-2,.76,4,.76)
for(let j=0;j<18;j++){let x=j*.2-1.7;part(grave,0x3d3021,x,3.5,-2,.03,1.5+Math.sin(j),.03);part(grave,0x213c2c,x,4,-2,1,.8,1,orb)}
const ring=part(grave,0xffcb43,.38,.18,.4,1,1,1,new T.TorusGeometry(.085,.017,8,32),true)
let models={},current=-1,focus=1.32,dist=2.5,cut=0
window.deliver=async(name,data)=>{
const bytes=await new Response(new Blob([Uint8Array.fromBase64?Uint8Array.fromBase64(data):Uint8Array.from(atob(data),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
new GLTFLoader().parse(bytes,'',({scene:g})=>{
let root=new T.Group(),box=new T.Box3().setFromObject(g,true),mid=box.getCenter(new T.Vector3()),bones={},rest={}
g.scale.setScalar(1.78/(box.max.y-box.min.y));g.position.set(-mid.x,-box.min.y,-mid.z).multiplyScalar(g.scale.x);root.add(g)
g.traverse(o=>{if(o.isMesh){o.frustumCulled=false;if(o.material.name==='Top' && /malam/.test(name))o.material.color.setHex(name.startsWith('erwin')?0x073437:0x38101b)}
if(o.isBone){
 bones[o.name]=o
 let Pm=new T.Quaternion()
 for(let p=o.parent;p&&p!==g;p=p.parent)Pm.premultiply(p.quaternion)
 rest[o.name]={Pm,L:o.quaternion.clone(),P:o.position.clone()}
}})
let i=cast.indexOf(name)
models[i]={root,bones,rest,name,sc:g,rot(n,x=0,y=0,z=0){
 const r=rest[n];if(!r)return
 bones[n].quaternion.copy(r.Pm).invert().multiply(new T.Quaternion().setFromEuler(new T.Euler(x,y,z))).multiply(r.Pm).multiply(r.L)
}}
root.visible=false;scene.add(root)
})}
let shot,partner,action,ready=false

const desk=new T.Group(),book=new T.Group(),leaf=new T.Group(),torch=new T.Group(),cloth=new T.Group()
scene.add(desk,torch,cloth);desk.add(book);book.add(leaf)
part(desk,0x522718,0,.97,.42,1.64,.09,.55)
for(let x of [-.68,.68])part(desk,0x321913,x,.46,.45,.09,.95,.09)
book.position.set(0,1.065,.39);book.rotation.x=.24
part(book,0x341710,0,0,0,.69,.045,.4)
for(let sign of [-1,1]){
 part(book,0xe3bf81,sign*.16,.032,0,.312,.022,.37)
 for(let j=0;j<7;j++)part(book,0x543820,sign*.16,.045,j*.038-.12,.21+.035*Math.sin(j),.002,.009)
}
part(leaf,0xe3bf81,.158,.05,0,.308,.008,.36)
for(let j=0;j<6;j++)part(leaf,0x47311d,.16,.056,j*.041-.12,.21,.002,.008)
const stamp=part(book,0xbf1922,-.15,.052,.032,1,1,1,new T.TorusGeometry(.048,.006,6,28))
stamp.rotation.x=Math.PI/2
part(torch,0x252624,0,0,0,.047,.047,.21,orb)
part(torch,0xffc54d,0,0,.1,.063,.063,.05,orb)
const beam=part(torch,0xfff4ab,0,0,.14,.05,.05,.024,orb,true)
part(cloth,0x452619,0,-.39,0,.065,1.46,.065)
for(let i=0;i<2;i++)part(cloth,0xd33724,.085,i*.045,0,.33,.05,.072).rotation.z=i?.22:-.35
cloth.position.set(.11,1.2,.38)
const veil=document.getElementById('veil')
let beat='',previous=-1,freeze=false,turn=0,deadline=0,wide=false
function fetchActor(i){
 if(i<0||models[i])return
 models[i]={}
 const script=document.createElement('script')
 script.src='lite_'+cast[i]+'.js'
 script.onerror=()=>{delete models[i]}
 document.head.append(script)
}
function show(ch,who,id,n='intro'){
 const token=++turn,change=ch!==previous,first=previous<0
 const caption=change?({1:'Rumah Juragan Harun',2:previous===1?'Keesokan pagi\nBalai Desa · 08.00':'Balai Desa',3:'Kampung Bukit Angker',4:'Tengah malam\nMakam Bukit',5:'Di bawah beringin',6:'Fajar menyingsing\nRumah Harun · 06.10'})[ch]:''
 previous=ch
 if(!change&&!first){
  const still=document.createElement('canvas')
  still.width=renderer.domElement.width;still.height=renderer.domElement.height
  renderer.render(scene,cam)
  still.getContext('2d').drawImage(renderer.domElement,0,0)
  still.style.zIndex='0'
  veil.replaceChildren(still)
 }
 freeze=true
 audio.pause()
 if(change)veil.textContent=caption||''
 veil.style.transitionDuration=change?'.38s':'0s'
 veil.classList.add('busy')
 const delay=first?0:change?390:0
 setTimeout(()=>{
 if(turn!==token)return
 stage(ch,who,id,n)
 const start=performance.now()
 function wait(){
 if(turn!==token)return
 const elapsed=performance.now()-start
 const loaded=models[current]?.root&&(partner<0||models[partner]?.root)
 if((!loaded&&elapsed<45000)||(caption&&elapsed<850)){
 if(elapsed>900&&!caption)veil.textContent='Menyiapkan adegan…'
 return setTimeout(wait,45)
 }
 if(!models[current]?.root){veil.textContent='Ketuk untuk memuat ulang adegan';veil.onclick=()=>{veil.onclick=null;delete models[current];show(ch,who,id,n)};return}
 freeze=false;ready=false
 requestAnimationFrame(()=>{if(token!==turn)return;veil.style.transitionDuration=change?'.5s':'.32s';veil.classList.remove('busy');play(id)})
 }
 wait()
 },delay)
}
function stage(ch,who,id,n){
 beat=id||n
 desk.visible=[107,108,'siti','chief',201,202,203,'v0','v1'].includes(beat)
 book.visible=beat!=='v1';torch.visible=beat==='v1';cloth.visible=['v2','safe'].includes(beat)
 stamp.visible=beat==='chief'||beat===108
 wide=desk.visible||cloth.visible||['house','grave','tree','ring','doubt','debt',308,314,113,208,307].includes(beat)

shot=id;ready=false
action=[101,105,207].includes(id)?'walk':[301].includes(id)?'run':id===304?'pickup':'talk'

let morning=[2,3,6].includes(ch)
hut.visible=[1,2,3,6].includes(ch);grave.visible=[4,5].includes(ch);ring.visible=ch===5
sky.intensity=morning?2:1;scene.background.setHex(morning?0xd5b486:0x214048);scene.fog.color.copy(scene.background)
current=({erwin:morning?7:0,gatot:morning?8:1,siti:2,harun:3,haryono:4,mbah:5,pocong:6,lagu:0,narator:ch===6?8:morning?7:0})[who]
partner=current===6||!id||id===105||action==='pickup'?-1:current===(morning?7:0)?(morning?8:1):(morning?7:0)
if(id===105)current=2
if(action==='run'||id===207)current=id===211?1:0
if(id===306)partner=1
if(action==='run'||id===207)partner=1-current
if([201,202,203,308].includes(id))partner=current===7?8:7
if(id===201){current=7;partner=8}
if(beat===106||beat==='siti'){current=2;partner=0;if(id===106){current=0;partner=2}}
if(beat==='chief'){current=4;partner=0}
if(beat==='house'||beat===113){current=1;partner=3}
if(beat==='grave'||beat==='tree'||beat==='ring'||beat==='doubt'){current=1;partner=0}
if(beat==='warn'||beat==='safe'){current=0;partner=1;action=beat==='warn'?'run':'walk'}
if(beat==='v2'){hut.visible=false;current=2;partner=7}
if(beat==='v1'){current=8;partner=7}
if(beat==='v0'){current=7;partner=5}
if(beat==='self'){current=0;action='pickup'}
if(beat==='debt'||beat===314){current=8;partner=6}
if(beat==='lost'){current=0;partner=6}
if(beat==='song'){current=0;partner=1;action='walk'}
if(id===104)fetchActor(2)
if(id===207&&state.n==='grave')fetchActor(6)
if(id===112||id===307){fetchActor(7);fetchActor(8)}
fetchActor(current);fetchActor(partner)
focus=id&&who!=='narator'?1.38:1.13;dist=id&&who!=='narator'?1.72:2.85;cut=performance.now()
}

const smooth=x=>T.MathUtils.smoothstep(x,0,1)
function plan(c,side){
 const FPS=60,N=361,run=action==='run',move=run||action==='walk'
 const distance=move?(run?5.7:shot===105?2.6:3.3):0
 const duration=run?2.45:3.4
 const x=side*(move?.34:wide?.355:.48),face=move?0:-side*.62
 const pos=Array.from({length:N},(_,i)=>{
  let u=Math.min(1,i/FPS/duration)
  return [x,(beat==='house'&&c.name.startsWith('gatot')?-.34*smooth(i/90):0)-distance*(1-u+.085*Math.sin(2*Math.PI*u))]})
 const hd=Array(N).fill(face)
 const gaya=c.name.startsWith('gatot')?'gatot':c.name.startsWith('erwin')?'erwin':'umum'
 c.track={pos,face,R:KBA.rencanaLangkah(c,{FPS,N,pos,hd,gaya,langkah:shot===105?.8:1,kakiAwal:side>0?1:0})}
}
function pose(c,dt,t,lead){
 const {pos,face,R}=c.track,i=Math.min(360,Math.floor(dt*60))
 c.root.position.set(pos[i][0],0,pos[i][1]);c.root.rotation.y=face
 for(let n in c.rest){let b=c.bones[n];b.quaternion.copy(c.rest[n].L);b.position.copy(c.rest[n].P)}
 const talk=action!=='pickup'&&lead&&!audio.paused&&shot!==101&&shot!==207&&shot!==301
 const j=action==='pickup'?smooth(dt/.95)*(1-smooth((dt-1.2)/1.1)):0
 const lift=action==='pickup'?smooth((dt-1.2)/1.1):0
 const fear=[113,208,307,314].includes(shot)&&lead?smooth(dt*2):0
 c.rot('head',.05*Math.sin(t*(lead?2:3))+.28*j+.2*lift,fear*.52+.06*Math.sin(t),fear*.1)
 c.rot('spine_01',.42*j);c.rot('spine_02',.34*j);c.rot('spine_03',.28*j-.12*fear+.02*Math.sin(t*2))
 c.rot('upperarm_r',-.24*j-.48*lift-.42*fear,0,.23*lift)
 c.rot('lowerarm_r',-.12-.12*j-1.14*lift-.85*fear,0,.55*lift)
 c.rot('lowerarm_l',-.2-(talk?.55+.28*Math.sin(t*3):0)-.75*fear)
 const reach=smooth(dt/.9),pulse=Math.sin(dt*2.4)
 if(desk.visible||beat==='v2'){
  const side=face>0?'l':'r'
  c.rot('head',.35*reach+.04*pulse,.09*pulse)
  c.rot('spine_02',.16*reach)
  if(lead)c.rot('upperarm_'+side,-.5*reach,0,face>0?.19:-.19)
  if(lead)c.rot('lowerarm_'+side,-(.38+.16*pulse)*reach,0,0)
 }
 if(lead&&['grave','doubt','debt',314].includes(beat))c.rot('head',.06,beat==='doubt'?.42*Math.sin(dt*5):-.84*reach)
 if(lead&&['ring','tree',308,307].includes(beat)){
  c.rot('head',.35*reach,0,0)
  c.rot('upperarm_r',-.53*reach,0,.16)
  c.rot('lowerarm_r',beat==='tree'?-.27:-1.17*reach,0,.23)
 }
 KBA.jalan(c,R,i,{jongkok:.51*j})
 c.root.updateMatrixWorld(true)
}
function tick(now){
 if(freeze){requestAnimationFrame(tick);return}
 const m=models[current],other=models[partner],t=now/1000
 if(!ready&&m?.root){
  ready=true;cut=now
  for(let c of Object.values(models))if(c.root)c.root.visible=false
  m.root.visible=true
  if(current!==6)plan(m,partner<0?0:[1,3,5,8].includes(current)?1:-1)
 }
 let dt=(now-cut)/1000
 if(ready){
 if(current===6)m.root.position.set(0,.1*Math.abs(Math.sin(5*t)),-1.5+1.5*smooth(dt/2))
 else pose(m,dt,t,true)
 if(other?.root&&partner===6){other.root.visible=true;other.root.position.set(-.44,.08*Math.abs(Math.sin(t*5)),-2.3+1.45*smooth(dt/3))}
 else if(other?.root){if(!other.root.visible){plan(other,[1,3,5,8].includes(current)?-1:1);other.root.visible=true}pose(other,dt,t,false)}
 leaf.rotation.z=3.08*smooth((dt-.5)/1.6)
 stamp.scale.setScalar(smooth(dt/1.6))
 cloth.rotation.y=.18*Math.sin(dt*3);cloth.scale.x=beat==='safe'?1:.05+.95*smooth(dt/2)
 torch.position.set(.12,1.08,.39);torch.rotation.y=.6*Math.sin(dt*2);beam.visible=dt>1.6||Math.sin(dt*18)>0
 const move=action==='walk'||action==='run',pickup=action==='pickup'
 let x=m.root.position.x,z=m.root.position.z
 ring.visible=[302,303,304,305,306,307,308,314,"tree","ring","self","debt"].includes(beat)
 ring.position.set(-.18,.075,.43);ring.scale.setScalar(pickup?.38:.33)
 if(ring.visible&&![302,303,"tree"].includes(beat)){
 const owner=models[beat==="self"?0:current===8?8:1],hand=owner?.bones?.index_01_r
 if(hand&&owner.root.visible)ring.position.lerp(hand.getWorldPosition(new T.Vector3()),pickup?smooth((dt-.92)/.25):1)
 else ring.visible=false
 }
 let dip=pickup?smooth(dt)*(1-smooth((dt-1.2)/1.1)):0
 let cx=move?0:x*.81,cy=move?.52:pickup?.86-.43*dip:focus-.17
 let frame=wide&&!move?smooth(dt/2.5):0
 if(wide&&!move){cx=.07*x*frame;cy=1.07-.085*frame;dist=3.42-.26*frame}
 cam.position.set(cx+(pickup?-1.15:.12*Math.sin(t*.36)),move?1.08:desk.visible?2.12+.22*frame:1.55-dip*.68,z+(move?4.42:pickup?2.65:dist)+.25*Math.exp(-dt*1.6))
 cam.lookAt(cx,cy,z)
 lamp.position.z=z+1.2
 }
 lamp.intensity=(desk.visible||cloth.visible?1.05:2.45)+.13*Math.sin(t*8);ring.rotation.y=t;renderer.render(scene,cam);requestAnimationFrame(tick)
}
requestAnimationFrame(tick)