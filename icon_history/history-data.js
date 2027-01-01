// アイコンの歴史のデータ
//
// 項目を足すときは、配列に1行追加するだけです。順番は問いません (日付順に並びます)。
// 日付は 'YYYY-MM-DD' の形で書きます。

// Windows とデザイン
// design を書くと、デザインの動きとして色付きで表示されます。
const events = [
	{ date: '1992-04-06', name: 'Windows 3.1' },
	{ date: '1993-07-27', name: 'Windows NT 3.1' },
	{ date: '1994-09-21', name: 'Windows NT 3.5' },
	{ date: '1995-05-30', name: 'Windows NT 3.51' },
	{ date: '1995-08-24', name: 'Windows 95' },
	{ date: '1996-08-24', name: 'Windows NT 4.0' },
	{ date: '1998-06-25', name: 'Windows 98' },
	{ date: '2000-02-17', name: 'Windows 2000' },
	{ date: '2000-09-14', name: 'Windows Me' },
	{ date: '2001-10-25', name: 'Windows XP', design: '3D icon' },
	{ date: '2007-01-30', name: 'Windows Vista' },
	{ date: '2009-10-22', name: 'Windows 7' },
	{ date: '2012-10-26', name: 'Windows 8' },
	{ date: '2013-09-18', name: 'iOS 7', design: 'flat design' },
	{ date: '2013-10-17', name: 'Windows 8.1' },
	{ date: '2014-06-25', name: 'Google', design: 'Material Design' },
	{ date: '2015-07-29', name: 'Windows 10' },
	{ date: '2017-05-11', name: 'Microsoft', design: 'Fluent Design' },
	{ date: '2021-10-05', name: 'Windows 11' },
];

// Tera Term と TTSSH
// icon を書くと、アイコンが変わった版として表示されます。
// 前の版と同じ画像を書くと、アイコンは出ますが、変わった版としては扱いません。
// icon がなければ、アイコンはそのままで載せたい版として表示されます。
// until を書くと、date から until までが開発の中断期間として、灰色の点線で表示されます。
// note は補足です。なくてもかまいません。
const teraterm = [
	{ date: '1994-02-24', version: '0.0', icon: 'teraterm-1.png', note: '16bit' },
	{ date: '1996-06-07', version: 'Pro 2.0', note: '32bit' },
	{ date: '1998-03-10', version: 'Pro 2.3', icon: 'teraterm-2.png', note: 'latest original' },
	{ date: '1998-03-10', until: '2004-03-02' },
	{ date: '2004-03-02', version: 'Pro 2.3+UTF-8 1.00', icon: 'teraterm-2.png' },
	{ date: '2006-07-26', version: 'Pro 4.42', icon: 'teraterm-3.png' },
	{ date: '2008-06-25', version: '4.59', icon: 'teraterm-4.png' },
	{ date: '2016-05-31', version: '4.91', icon: 'teraterm-5.png' },
	{ date: '2023-10-15', version: '5.0', icon: 'teraterm-6.png' },
];

const ttssh = [
	{ date: '1998-05-20', version: '1.0', icon: 'ttsecure-1.png' },
	{ date: '2001-02-18', version: '1.5.4', note: 'latest original' },
	{ date: '2001-02-18', until: '2004-08-05' },
	{ date: '2004-08-05', version: 'TTSSH2 1.00 alpha1', icon: 'ttsecure-1.png' },
	{ date: '2006-07-26', version: '2.30', icon: 'ttsecure-2.png' },
	{ date: '2008-06-25', version: '2.47', icon: 'ttsecure-3.png' },
	{ date: '2012-12-02', version: '2.63', icon: 'ttsecure-4.png' },
	{ date: '2014-02-28', version: '2.68', icon: 'ttsecure-5.png' },
	{ date: '2016-05-31', version: '2.77', icon: 'ttsecure-6.png' },
	{ date: '2023-10-15', version: '3.0', icon: 'ttsecure-7.png' },
];
