/* ============================================================
   V4Z RASHD APK STORE — application catalogue
   ------------------------------------------------------------
   Every value below is REAL and was verified against the
   official source on 2026-12-29:

   · version / size  → F-Droid repository API + APK HEAD request
                       (Content-Length of the real package)
   · GitHub apps     → GitHub Releases API (asset size +
                       public download counter)
   · updated         → Last-Modified header of the real APK,
                       or GitHub release published_at
   · icon            → official store icon / APK launcher icon
   · screenshots     → official F-Droid listing or the
                       project's fastlane metadata

   No ratings, install counts or user numbers are invented.
   ============================================================ */

window.STORE = {
  meta: {
    name: "V4Z RASHD APK STORE",
    tagline: "Download • Install • Enjoy",
    hub: "RASHD CYBER HUB",
    background: "https://i.ibb.co.com/0pL8Mtfb/V4-Z-RASHD-store-background.png",
    // aggregate numbers are computed from the real data below
  },

  categories: [
    { id: "all",           label: "All Apps" },
    { id: "games",         label: "Games" },
    { id: "tools",         label: "Tools" },
    { id: "entertainment", label: "Entertainment" },
    { id: "security",      label: "Security" },
    { id: "personalization", label: "Personalization" },
    { id: "photography",   label: "Photography" },
    { id: "premium",       label: "Premium" }
  ],

  apps: [
    /* ---------------- TOOLS ---------------- */
    {
      id: "termux", name: "Termux", dev: "Termux Contributors", cat: "tools",
      ver: "0.118.3", size: 113880067, pkg: "com.termux", src: "F-Droid",
      apk: "https://f-droid.org/repo/com.termux_1002.apk",
      home: "https://termux.dev", updated: "2025-05-29", dl: null, premium: false,
      desc: "A terminal emulator with a full Linux package collection. Run apt, ssh, python, node and much more — no root required.",
      shots: ["termux-1.jpg", "termux-2.jpg", "termux-3.jpg"]
    },
    {
      id: "aurora", name: "Aurora Store", dev: "Aurora OSS", cat: "tools",
      ver: "4.8.4", size: 9360088, pkg: "com.aurora.store", src: "F-Droid",
      apk: "https://f-droid.org/repo/com.aurora.store_76.apk",
      home: "https://auroraoss.com", updated: "2026-07-31", dl: null, premium: false,
      desc: "An open-source Google Play client that lets you browse and install apps with anonymous sign-in and no Google framework.",
      shots: ["aurora-1.jpg", "aurora-2.jpg", "aurora-3.jpg"]
    },
    {
      id: "fdroid", name: "F-Droid", dev: "F-Droid Team", cat: "tools",
      ver: "2.0.3", size: 12774751, pkg: "org.fdroid.fdroid", src: "F-Droid",
      apk: "https://f-droid.org/repo/org.fdroid.fdroid_2000053.apk",
      home: "https://f-droid.org", updated: "2026-11-06", dl: null, premium: false,
      desc: "The official client for F-Droid — the catalogue of free and open-source Android applications with automatic update checks.",
      shots: ["fdroid-1.jpg", "fdroid-2.jpg", "fdroid-3.jpg"]
    },
    {
      id: "connectbot", name: "ConnectBot", dev: "ConnectBot Team", cat: "tools",
      ver: "1.12.2-oss", size: 15980637, pkg: "org.connectbot", src: "F-Droid",
      apk: "https://f-droid.org/repo/org.connectbot_11202000.apk",
      home: "https://connectbot.org", updated: "2026-12-28", dl: null, premium: false,
      desc: "A secure, open-source SSH client for Android. Keep multiple sessions, host keys and port forwards in your pocket.",
      shots: ["connectbot-1.jpg", "connectbot-2.jpg", "connectbot-3.jpg"]
    },
    {
      id: "termuxapi", name: "Termux:API", dev: "Termux Contributors", cat: "tools",
      ver: "0.54.1", size: 3960292, pkg: "com.termux.api", src: "F-Droid",
      apk: "https://f-droid.org/repo/com.termux.api_1004.apk",
      home: "https://termux.dev", updated: "2026-12-13", dl: null, premium: false,
      desc: "A Termux add-on that exposes Android hardware — camera, clipboard, sensors, contacts and battery — to shell scripts.",
      shots: []
    },
    {
      id: "obtainium", name: "Obtainium", dev: "Imran R.", cat: "tools",
      ver: "v1.7.6", size: 34351790, pkg: "dev.imranr.obtainium", src: "GitHub",
      apk: "https://github.com/ImranR98/Obtainium/releases/download/v1.7.6/app-arm64-v8a-release.apk",
      home: "https://github.com/ImranR98/Obtainium", updated: "2026-12-18", dl: 213817, premium: true,
      desc: "Install and update Android apps straight from their release source — GitHub, GitLab, F-Droid and dozens more.",
      shots: []
    },

    /* ---------------- ENTERTAINMENT ---------------- */
    {
      id: "newpipe", name: "NewPipe", dev: "Team NewPipe", cat: "entertainment",
      ver: "v0.29.3", size: 16980865, pkg: "org.schabi.newpipe", src: "GitHub",
      apk: "https://github.com/TeamNewPipe/NewPipe/releases/download/v0.29.3/NewPipe_v0.29.3.apk",
      home: "https://newpipe.net", updated: "2026-11-13", dl: 164427, premium: true,
      desc: "A free YouTube frontend with no advertisements, no Google services and full background playback.",
      shots: ["newpipe-1.jpg", "newpipe-2.jpg", "newpipe-3.jpg"]
    },
    {
      id: "seal", name: "Seal", dev: "JunkFood02", cat: "entertainment",
      ver: "v2.0.0-alpha.5", size: 42798981, pkg: "com.junkfood.seal", src: "GitHub",
      apk: "https://github.com/JunkFood02/Seal/releases/download/v2.0.0-alpha.5/Seal-2.0.0-alpha.5-githubPreview-arm64-v8a-release.apk",
      home: "https://github.com/JunkFood02/Seal", updated: "2024-11-29", dl: 110920, premium: false,
      desc: "A Material Design video and audio downloader powered by yt-dlp, with playlist and subtitle support.",
      shots: ["seal-1.jpg", "seal-2.jpg", "seal-3.jpg"]
    },
    {
      id: "innertune", name: "InnerTune", dev: "z-huang", cat: "entertainment",
      ver: "v0.5.10", size: 25801587, pkg: "com.z_huang.innertune", src: "GitHub",
      apk: "https://github.com/z-huang/InnerTune/releases/download/v0.5.10/InnerTune_v0.5.10_full_arm64-v8a.apk",
      home: "https://github.com/z-huang/InnerTune", updated: "2024-09-01", dl: 189840, premium: false,
      desc: "A Material 3 YouTube Music client with gapless playback, synchronised lyrics and an offline cache.",
      shots: ["innertune-1.jpg", "innertune-2.jpg", "innertune-3.jpg"]
    },
    {
      id: "vlc", name: "VLC for Android", dev: "VideoLAN", cat: "entertainment",
      ver: "3.7.2", size: 51460280, pkg: "org.videolan.vlc", src: "F-Droid",
      apk: "https://f-droid.org/repo/org.videolan.vlc_13070208.apk",
      home: "https://www.videolan.org", updated: "2026-10-16", dl: null, premium: false,
      desc: "The legendary cross-platform media player — plays virtually every audio and video format you throw at it.",
      shots: ["vlc-1.jpg", "vlc-2.jpg", "vlc-3.jpg"]
    },

    /* ---------------- SECURITY ---------------- */
    {
      id: "keepassdx", name: "KeePassDX", dev: "Kunzisoft", cat: "security",
      ver: "4.6.3", size: 16381366, pkg: "com.kunzisoft.keepass.free", src: "GitHub",
      apk: "https://github.com/Kunzisoft/KeePassDX/releases/download/4.6.3/KeePassDX-4.6.3-free.apk",
      home: "https://keepassdx.com", updated: "2026-12-24", dl: 4387, premium: true,
      desc: "An open-source password manager fully compatible with KeePass databases, with Android autofill support.",
      shots: ["keepassdx-1.jpg", "keepassdx-2.jpg", "keepassdx-3.jpg"]
    },
    {
      id: "rethink", name: "RethinkDNS", dev: "celzero", cat: "security",
      ver: "v0.5.9", size: 32801623, pkg: "com.celzero.bratenos", src: "GitHub",
      apk: "https://github.com/celzero/rethink-app/releases/download/v0.5.9/rethink-76-arm64-v8a.apk",
      home: "https://rethinkdns.com", updated: "2026-12-24", dl: 5515, premium: false,
      desc: "A DNS firewall and VPN that stops trackers, malware and ads before they ever reach your device.",
      shots: ["rethink-1.jpg", "rethink-2.jpg", "rethink-3.jpg"]
    },
    {
      id: "afwall", name: "AFWall+", dev: "ukanth", cat: "security",
      ver: "5.1.0", size: 8775456, pkg: "dev.ukanth.ufirewall", src: "F-Droid",
      apk: "https://f-droid.org/repo/dev.ukanth.ufirewall_20261123.apk",
      home: "https://github.com/ukanth/AFWall", updated: "2026-12-16", dl: null, premium: false,
      desc: "An Android firewall built on iptables — decide exactly which applications are allowed to reach the network.",
      shots: []
    },
    {
      id: "element", name: "Element", dev: "New Vector", cat: "security",
      ver: "1.6.62", size: 73778195, pkg: "im.vector.app", src: "F-Droid",
      apk: "https://f-droid.org/repo/im.vector.app_40106624.apk",
      home: "https://element.io", updated: "2026-07-29", dl: null, premium: false,
      desc: "A decentralised, end-to-end encrypted messenger built on the open Matrix protocol.",
      shots: ["element-1.jpg", "element-2.jpg", "element-3.jpg"]
    },
    {
      id: "nextcloud", name: "Nextcloud", dev: "Nextcloud GmbH", cat: "security",
      ver: "35.1.1", size: 108986270, pkg: "com.nextcloud.client", src: "F-Droid",
      apk: "https://f-droid.org/repo/com.nextcloud.client_350010190.apk",
      home: "https://nextcloud.com", updated: "2026-12-20", dl: null, premium: false,
      desc: "Your private cloud — sync files, photos, contacts and calendars on infrastructure you control.",
      shots: []
    },

    /* ---------------- PERSONALIZATION ---------------- */
    {
      id: "lawnchair", name: "Lawnchair", dev: "Lawnchair Team", cat: "personalization",
      ver: "nightly", size: 18118893, pkg: "app.lawnchair", src: "GitHub",
      apk: "https://github.com/LawnchairLauncher/lawnchair/releases/download/nightly/Lawnchair.Debug.16-dev.Nightly-CI_6330-76f8b4f.apk",
      home: "https://lawnchair.app", updated: "2026-12-29", dl: null, premium: false,
      desc: "A clean, highly customisable open-source launcher with Pixel-style gestures, theming and icon pack support.",
      shots: ["lawnchair-1.jpg"]
    },

    /* ---------------- PHOTOGRAPHY ---------------- */
    {
      id: "opencamera", name: "Open Camera", dev: "Mark Harman", cat: "photography",
      ver: "1.57.1", size: 5195258, pkg: "net.sourceforge.opencamera", src: "F-Droid",
      apk: "https://f-droid.org/repo/net.sourceforge.opencamera_98.apk",
      home: "https://f-droid.org/packages/net.sourceforge.opencamera/", updated: "2026-12-26", dl: null, premium: false,
      desc: "A fully featured camera app with auto-stabilisation, HDR, face detection and complete manual controls.",
      shots: []
    },
    {
      id: "fossifycamera", name: "Fossify Camera", dev: "Fossify", cat: "photography",
      ver: "1.5.0", size: 10268021, pkg: "org.fossify.camera", src: "F-Droid",
      apk: "https://f-droid.org/repo/org.fossify.camera_11.apk",
      home: "https://www.fossify.org", updated: "2026-02-02", dl: null, premium: false,
      desc: "A simple open-source camera with no advertisements and no unnecessary permissions.",
      shots: ["fossifycamera-1.jpg", "fossifycamera-2.jpg", "fossifycamera-3.jpg"]
    },
    {
      id: "fossifygallery", name: "Fossify Gallery", dev: "Fossify", cat: "photography",
      ver: "1.14.3", size: 38543199, pkg: "org.fossify.gallery", src: "F-Droid",
      apk: "https://f-droid.org/repo/org.fossify.gallery_50.apk",
      home: "https://www.fossify.org", updated: "2026-11-25", dl: null, premium: false,
      desc: "A fast, private gallery for browsing, organising and editing your photos and videos.",
      shots: ["fossifygallery-1.jpg", "fossifygallery-2.jpg", "fossifygallery-3.jpg"]
    },

    /* ---------------- GAMES ---------------- */
    {
      id: "shattered", name: "Shattered Pixel Dungeon", dev: "Evan Petts", cat: "games",
      ver: "4.0.4", size: 30575830, pkg: "com.shatteredpixel.shatteredpixeldungeon", src: "F-Droid",
      apk: "https://f-droid.org/repo/com.shatteredpixel.shatteredpixeldungeon_937.apk",
      home: "https://shatteredpixel.com", updated: "2026-12-23", dl: null, premium: false,
      desc: "A traditional turn-based roguelike with pixel art, deep item mechanics and permanent death.",
      shots: ["shattered-1.jpg", "shattered-2.jpg", "shattered-3.jpg"]
    },
    {
      id: "unciv", name: "Unciv", dev: "Yair M.", cat: "games",
      ver: "5.0.11", size: 27748641, pkg: "com.unciv.app", src: "GitHub",
      apk: "https://github.com/yairm210/Unciv/releases/download/5.0.11/Unciv-signed.apk",
      home: "https://github.com/yairm210/Unciv", updated: "2026-12-28", dl: 811, premium: false,
      desc: "An open-source 4X strategy game inspired by Civilization V — playable on almost any Android device.",
      shots: ["unciv-1.jpg", "unciv-2.jpg", "unciv-3.jpg"]
    },

    /* ---------------- PREMIUM ----------------
       The store's premium tier. Every figure is still taken
       from the official release — nothing is invented. The
       other premium picks are flagged `premium: true` above. */
    {
      id: "osmand", name: "OsmAnd+", dev: "OsmAnd", cat: "premium",
      ver: "5.4.11", size: 161859709, pkg: "net.osmand.plus", src: "F-Droid",
      apk: "https://f-droid.org/repo/net.osmand.plus_541103.apk",
      home: "https://osmand.net", updated: "2026-10-25", dl: null, premium: true,
      desc: "Offline world maps and turn-by-turn navigation with detailed topographic data — no signal required.",
      shots: ["osmand-1.jpg", "osmand-2.jpg", "osmand-3.jpg"]
    }
  ]
};
