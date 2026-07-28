window.PockeeLegalContent = {
  "zh-Hans": {
    shared: {
      languageLabel: "语言",
      effectiveLabel: "生效日期",
      navLabel: "法律与支持页面",
      navPrivacy: "隐私政策",
      navTerms: "服务条款",
      navSupport: "帮助与支持",
      navDelete: "账号与数据删除"
    },
    pages: {
      privacy: {
        eyebrow: "隐私与数据",
        title: "隐私政策",
        intro: "Pockee 采用本地优先的数据方式。本政策说明当前上架版本处理哪些信息、数据保存在哪里，以及你可以如何控制这些数据。",
        date: "2026 年 7 月 28 日",
        notice: "简要说明：Pockee 当前不接入广告、第三方统计或跨 App 追踪。你的财务记录默认保存在设备本地；只有在你主动启用时，才会进入你的 iCloud 私有数据库。",
        sections: [
          {
            title: "1. 适用范围",
            paragraphs: [
              "本政策适用于 Pockee iOS App 及其与隐私、支持和数据删除有关的公开页面。它以当前公开版本实际提供的功能为准，包括账本、心愿、零钱罐、预购提醒、资产账户、通知、本地保存、Apple 登录和可选 iCloud 备份。"
            ]
          },
          {
            title: "2. 你在 App 中创建的数据",
            paragraphs: ["为了提供你主动使用的功能，Pockee 会在设备上处理并保存以下内容："],
            list: [
              "账本与流水：收支金额、分类或自定义分类、日期和时间、备注、所属账本。",
              "心愿与存钱记录：心愿名称、目标金额、已存金额、计划周期、存入或取出记录，以及你主动选择的心愿图片。",
              "预购与提醒：计划购买项目、计划日期、提醒提前量和提醒时间。",
              "资产账户：账户名称、类型、余额和备注。资产余额独立维护，不与记账流水自动绑定。",
              "偏好设置：语言、货币、外观、金额隐藏状态、提醒设置、头像和其他界面偏好。"
            ]
          },
          {
            title: "3. Apple 登录信息",
            paragraphs: [
              "Pockee 不要求登录即可使用本地模式。如果你选择“通过 Apple 登录”，Apple 可能在首次授权时向 App 提供专用于 Pockee 的用户标识符，以及你同意提供的姓名或电子邮件地址。Pockee 将这些信息保存在设备本地，用于显示登录状态和识别 iCloud 备份身份。",
              "开发者没有自建账号服务器，不使用这些信息投放广告、创建营销画像或跨 App 追踪你。你可以在 Apple ID 设置中停止使用 Pockee 的 Apple 登录。"
            ]
          },
          {
            title: "4. 数据保存与 iCloud",
            paragraphs: [
              "数据默认保存在你的设备本地。卸载 App、清除 App 数据或设备损坏可能导致仅存于本地的数据无法恢复。",
              "当符合会员条件、已连接 Apple ID 且你主动执行备份或恢复时，Pockee 使用 Apple CloudKit 将 App 数据保存到你的 iCloud 私有数据库。私有数据库由你的 Apple ID 控制，开发者不能浏览其中的账本、心愿、资产或图片内容。",
              "iCloud 的可用性、保留和安全也受 Apple 的条款、系统设置、存储空间及服务状态约束。"
            ]
          },
          {
            title: "5. 图片、通知与系统权限",
            paragraphs: [
              "当你为心愿选择图片时，Pockee 只读取你通过系统照片选择器明确选中的图片，不请求浏览完整照片图库。",
              "当你开启每日记账提醒或预购提醒时，Pockee 会请求通知权限，并在设备上安排本地通知。提醒内容可能出现在锁定屏幕；你可在 App 或 iOS 设置中关闭通知。",
              "Pockee 不请求精确位置、通讯录、麦克风或广告标识符权限。"
            ]
          },
          {
            title: "6. 购买与 Apple 服务",
            paragraphs: [
              "会员购买与恢复由 Apple StoreKit 和 App Store 处理。开发者不会收到你的银行卡号或完整支付凭据。Apple 可能根据其政策向开发者提供产品、交易状态和退款状态等必要信息。",
              "当前版本还使用 Apple 提供的 Sign in with Apple、iCloud CloudKit、照片选择器和本地通知能力。Pockee 当前不集成广告 SDK、第三方分析 SDK、AI 服务或跨 App 追踪工具。"
            ]
          },
          {
            title: "7. 支持沟通",
            paragraphs: [
              "如果你主动通过电子邮件联系我们，我们会处理你在邮件中提供的邮箱地址、问题描述和附件，仅用于回复、排查问题和维护必要的沟通记录。请不要发送 Apple ID 密码、支付凭据或未遮挡的敏感财务截图。",
              "支持信息不会出售或用于广告。除非法律要求或为处理你的请求所必需，我们不会向其他方披露。"
            ]
          },
          {
            title: "8. 数据控制、保留与删除",
            paragraphs: [
              "你可以在 App 内修改或删除单条记录。你也可以依照 <a href=\"{deleteURL}\">账号与数据删除说明</a> 删除本地数据，并在已启用 iCloud 时尝试删除 Pockee 的 iCloud 私有记录。",
              "本地数据会保留到你修改、删除、清除 App 数据或卸载 App。私有 iCloud 数据会保留到你在 App 中删除、通过 Apple 管理，或 Apple 按其政策处理。支持邮件会在解决问题和履行必要义务所需的合理期限内保留。"
            ]
          },
          {
            title: "9. 儿童隐私与安全",
            paragraphs: [
              "Pockee 不面向 13 岁以下儿童设计，也不会有意收集儿童个人信息。若你认为儿童向我们发送了个人信息，请通过支持页面联系。",
              "我们使用 iOS 沙盒、Apple 提供的安全传输和私有 CloudKit 数据库降低风险，但任何存储方式都无法保证绝对安全。请保护设备密码和 Apple ID，并谨慎展示包含金额的通知或截图。"
            ]
          },
          {
            title: "10. 政策更新与联系",
            paragraphs: [
              "若数据处理方式、服务提供商或功能范围发生实质变化，我们会更新本政策和生效日期，并在需要时于 App 内提示。",
              "对本政策有疑问，请访问 <a href=\"{supportURL}\">帮助与支持</a> 或发送邮件至 <a href=\"mailto:5232@88.com\">5232@88.com</a>。"
            ]
          }
        ]
      },
      terms: {
        eyebrow: "使用规则",
        title: "服务条款",
        intro: "这些条款说明你使用 Pockee 时的权利、责任与服务边界。",
        date: "2026 年 7 月 28 日",
        notice: "Pockee 是记录和整理工具，不提供投资、理财、税务、法律或其他专业建议。",
        sections: [
          {
            title: "1. 接受条款",
            paragraphs: [
              "下载、访问或使用 Pockee 即表示你同意本条款和 <a href=\"{privacyURL}\">隐私政策</a>。若不同意，请停止使用并删除 App。",
              "除本条款外，Apple 的标准最终用户许可协议（Standard EULA）适用于通过 App Store 获得的 Pockee；若两者冲突，以适用法律和 Apple 平台规则要求为准。"
            ]
          },
          {
            title: "2. 服务内容",
            paragraphs: [
              "Pockee 提供本地记账、多个账本、日历与月度统计、心愿和存钱记录、预购提醒、资产余额管理、可选 iCloud 备份及相关设置。",
              "我们可能为修复问题、提升安全性或适配系统而调整功能。不同设备、地区、系统版本或 Apple 服务状态可能影响功能可用性。"
            ]
          },
          {
            title: "3. 你的责任",
            list: [
              "确认输入的金额、分类、日期、账户余额和其他内容准确、合法。",
              "妥善保管设备、Apple ID 和访问凭据，并自行决定是否启用 iCloud。",
              "在删除 App、换机或执行高风险操作前，根据需要确认备份状态。",
              "不得利用 Pockee 违法、欺诈、侵犯他人权利，或干扰 App、CloudKit、StoreKit 和相关系统。"
            ]
          },
          {
            title: "4. 非专业建议",
            paragraphs: [
              "Pockee 展示的余额、汇总、进度、提醒和统计均基于你输入的数据与本地计算，仅用于个人记录和参考。它们不构成投资、财务规划、会计、税务、法律、信贷或其他专业建议，也不保证任何储蓄或消费结果。重要决定应由你独立核对并在需要时咨询合格专业人士。"
            ]
          },
          {
            title: "5. 一次性会员与付款",
            paragraphs: [
              "Pockee 的轻量永久会员为一次性非消耗型 App 内购买，解锁当前页面列明的会员权益。实际售价、税费、币种、支付、退款和家庭共享资格以 Apple App Store 显示及其规则为准。",
              "购买由 Apple 处理。你可以使用购买时的同一 Apple ID 在 App 内恢复符合条件的购买。所谓“永久”指该产品在 Pockee 持续提供并受支持期间无需重复购买，不表示任何功能、系统或在线服务永远不变或永不中断。"
            ]
          },
          {
            title: "6. 本地数据与 iCloud",
            paragraphs: [
              "Pockee 默认将数据保存在设备本地。可选 iCloud 功能依赖你的 Apple ID、iCloud 设置、网络、存储空间、CloudKit 状态和会员资格。同步可能延迟、冲突或失败。",
              "你应在执行删除、换机或恢复前核对数据。法律允许的最大范围内，我们不对因误操作、设备故障、系统更新、Apple 服务异常或未完成备份造成的数据丢失负责。"
            ]
          },
          {
            title: "7. 知识产权",
            paragraphs: [
              "Pockee 的软件、界面、原创图像、名称、文字和其他受保护内容归其权利人所有。条款仅授予你为个人、非商业目的使用 App 的有限、可撤销、不可转让权利。未经许可，不得复制、出售、出租、反向工程、规避技术限制或制作混淆性衍生产品，但适用法律明确允许的除外。"
            ]
          },
          {
            title: "8. 免责声明与责任限制",
            paragraphs: [
              "在适用法律允许的范围内，Pockee 按“现状”和“可用”提供，不承诺无错误、不中断或完全符合每位用户的需求。对因使用或无法使用 App 产生的间接、附带、特殊或后果性损失，我们在法律允许范围内不承担责任。",
              "某些司法辖区不允许排除特定保证或限制责任，此时相应限制仅在当地法律允许的最大范围内适用。"
            ]
          },
          {
            title: "9. 更新、终止与联系",
            paragraphs: [
              "我们可能为反映产品或法律变化更新本条款。更新内容会发布于本页并修改生效日期。若重大变化需要额外同意，我们会按适用规则处理。",
              "你可以随时停止使用并删除 App。有关条款、购买或服务的问题，请访问 <a href=\"{supportURL}\">帮助与支持</a>。"
            ]
          }
        ]
      },
      support: {
        eyebrow: "我们可以帮你",
        title: "帮助与支持",
        intro: "遇到使用、购买、备份或数据问题时，可通过以下方式联系 Pockee。",
        date: "2026 年 7 月 28 日",
        notice: "为了保护隐私，请勿发送 Apple ID 密码、验证码、完整支付信息或未遮挡的敏感账单截图。",
        sections: [
          {
            title: "联系支持",
            paragraphs: [
              "邮件：<a href=\"mailto:5232@88.com\">5232@88.com</a>",
              "建议在邮件中写明 Pockee 版本、iOS 版本、设备型号、问题发生页面、复现步骤和预期结果。截图请先遮挡真实金额、姓名和其他敏感信息。"
            ],
            actions: [
              { label: "发送支持邮件", href: "mailto:5232@88.com?subject=Pockee%20支持" }
            ]
          },
          {
            title: "博主合作 / 内容测评",
            paragraphs: [
              "合作推广、内容测评和上架反馈可发送邮件至 <a href=\"mailto:5232@88.com\">5232@88.com</a>，或在微信中搜索 <strong>ycbhsz</strong>。请在开头注明“Pockee 合作”。"
            ]
          },
          {
            title: "数据保存在哪里？",
            paragraphs: [
              "Pockee 默认保存在当前设备本地。符合会员条件、连接 Apple ID 并主动使用备份或恢复时，数据会进入你自己的 iCloud 私有数据库，开发者无法直接查看。换机或卸载前请确认备份状态。"
            ]
          },
          {
            title: "如何购买或恢复会员？",
            paragraphs: [
              "在“我的”页面打开轻量永久会员页面即可查看由 App Store 返回的本地化价格并购买。恢复时请登录购买所用的同一 Apple ID，然后点击“恢复购买”。付款与退款由 Apple 处理。"
            ]
          },
          {
            title: "提醒为什么没有出现？",
            paragraphs: [
              "请确认 App 内提醒开关、日期和时间正确，并在 iOS“设置 > 通知 > Pockee”中允许通知。低电量、专注模式和系统通知摘要也可能改变通知出现方式。预购提醒与每日记账提醒互相独立。"
            ]
          },
          {
            title: "如何删除数据？",
            paragraphs: [
              "你可以删除单条记录，也可以在 App 内删除账号与数据。具体路径、删除范围和 Apple 购买记录说明请查看 <a href=\"{deleteURL}\">账号与数据删除</a>。"
            ]
          }
        ]
      },
      deleteAccount: {
        eyebrow: "你的数据由你控制",
        title: "账号与数据删除",
        intro: "你可以直接在 Pockee 内删除本地身份、记录和可访问的 iCloud 私有数据。",
        date: "2026 年 7 月 28 日",
        notice: "删除操作不可撤销。请先确认是否需要备份，并阅读确认页列出的删除范围。",
        sections: [
          {
            title: "1. 在 App 内发起删除",
            paragraphs: ["当前版本的操作路径："],
            ordered: true,
            list: [
              "打开 Pockee，进入“我的”。",
              "点击右上角设置按钮，进入“账号”。",
              "展开“更多账号操作”。",
              "选择“删除账号与数据”，阅读说明并确认。"
            ]
          },
          {
            title: "2. 删除哪些内容",
            paragraphs: [
              "确认后，Pockee 会清除当前设备中的登录身份、本地账本与流水、心愿与存钱记录、预购项目、资产账户、草稿、提醒和偏好设置。",
              "如果你已通过 Apple 登录并使用 iCloud，App 还会尝试删除 Pockee 在你 iCloud 私有数据库中的记录。网络或 iCloud 服务异常时，删除可能失败；App 会提示结果，你可在网络恢复后重试。"
            ]
          },
          {
            title: "3. 不会删除哪些内容",
            paragraphs: [
              "此操作不会删除你的 Apple ID、其他 App 数据或 Apple 管理的 App Store 购买历史，也不会自动申请退款。购买记录与退款请通过 Apple 的购买记录和支持渠道管理。",
              "仅卸载 Pockee 通常会移除本机数据，但不会保证删除此前保存到 iCloud 的私有记录。若要完整处理，请优先使用 App 内“删除账号与数据”。"
            ]
          },
          {
            title: "4. 停止使用 Apple 登录",
            paragraphs: [
              "你还可以在 iOS“设置 > Apple ID > 登录与安全性 > 使用 Apple 登录”中找到 Pockee 并停止使用。不同系统版本的菜单名称可能略有差异。停止 Apple 登录不会替代 App 内的数据删除流程。"
            ]
          },
          {
            title: "5. 无法使用 App 时",
            paragraphs: [
              "如果无法打开 App 或删除流程持续报错，请发送邮件说明情况。由于开发者不能直接浏览你的 iCloud 私有数据库，我们会提供排查与操作指引，而不会要求你的 Apple ID 密码或验证码。"
            ],
            actions: [
              { label: "联系删除支持", href: "mailto:5232@88.com?subject=Pockee%20数据删除请求" },
              { label: "返回隐私政策", href: "{privacyURL}" }
            ]
          }
        ]
      }
    }
  },
  "zh-Hant": {
    shared: {
      languageLabel: "語言",
      effectiveLabel: "生效日期",
      navLabel: "法律與支援頁面",
      navPrivacy: "隱私權政策",
      navTerms: "服務條款",
      navSupport: "說明與支援",
      navDelete: "帳號與資料刪除"
    },
    pages: {
      privacy: {
        eyebrow: "隱私與資料",
        title: "隱私權政策",
        intro: "Pockee 採用本機優先的資料方式。本政策說明目前上架版本處理哪些資訊、資料儲存位置，以及你可以如何控制這些資料。",
        date: "2026 年 7 月 28 日",
        notice: "簡要說明：Pockee 目前不使用廣告、第三方分析或跨 App 追蹤。你的財務記錄預設儲存在裝置本機；只有在你主動啟用時，才會進入你的 iCloud 私有資料庫。",
        sections: [
          { title: "1. 適用範圍", paragraphs: ["本政策適用於 Pockee iOS App 及其隱私、支援和資料刪除公開頁面。內容以目前公開版本的實際功能為準，包括帳本、願望、零錢罐、預購提醒、資產帳戶、通知、本機儲存、Apple 登入和可選 iCloud 備份。"] },
          { title: "2. 你在 App 中建立的資料", paragraphs: ["為了提供你主動使用的功能，Pockee 會在裝置上處理並儲存以下內容："], list: ["帳本與交易：收支金額、分類或自訂分類、日期和時間、備註、所屬帳本。", "願望與存錢記錄：願望名稱、目標金額、已存金額、計畫期間、存入或取出記錄，以及你主動選擇的願望圖片。", "預購與提醒：計畫購買項目、計畫日期、提前提醒天數和提醒時間。", "資產帳戶：帳戶名稱、類型、餘額和備註。資產餘額獨立維護，不會與記帳交易自動綁定。", "偏好設定：語言、貨幣、外觀、金額隱藏狀態、提醒、頭像和其他介面偏好。"] },
          { title: "3. Apple 登入資訊", paragraphs: ["Pockee 不要求登入即可使用本機模式。如果你選擇「透過 Apple 登入」，Apple 可能在首次授權時向 App 提供 Pockee 專用的使用者識別碼，以及你同意提供的姓名或電子郵件。Pockee 將這些資訊儲存在裝置本機，用於顯示登入狀態和識別 iCloud 備份身分。", "開發者沒有自建帳號伺服器，不會使用這些資訊投放廣告、建立行銷輪廓或跨 App 追蹤你。你可以在 Apple ID 設定中停止 Pockee 使用 Apple 登入。"] },
          { title: "4. 資料儲存與 iCloud", paragraphs: ["資料預設儲存在你的裝置本機。移除 App、清除 App 資料或裝置損壞，可能導致僅儲存在本機的資料無法還原。", "當符合會員資格、已連接 Apple ID 且你主動執行備份或還原時，Pockee 使用 Apple CloudKit 將 App 資料儲存到你的 iCloud 私有資料庫。私有資料庫由你的 Apple ID 控制，開發者無法瀏覽其中的帳本、願望、資產或圖片內容。", "iCloud 的可用性、保留和安全也受 Apple 的條款、系統設定、儲存空間及服務狀態約束。"] },
          { title: "5. 圖片、通知與系統權限", paragraphs: ["當你為願望選擇圖片時，Pockee 只讀取你透過系統照片選擇器明確選取的圖片，不會要求瀏覽完整照片圖庫。", "當你開啟每日記帳提醒或預購提醒時，Pockee 會要求通知權限，並在裝置上安排本機通知。提醒內容可能出現在鎖定畫面；你可在 App 或 iOS 設定中關閉通知。", "Pockee 不要求精確位置、聯絡人、麥克風或廣告識別碼權限。"] },
          { title: "6. 購買與 Apple 服務", paragraphs: ["會員購買與還原由 Apple StoreKit 和 App Store 處理。開發者不會收到你的卡號或完整付款憑證。Apple 可能依其政策向開發者提供產品、交易狀態和退款狀態等必要資訊。", "目前版本還使用 Apple 提供的 Sign in with Apple、iCloud CloudKit、照片選擇器和本機通知。Pockee 目前不整合廣告 SDK、第三方分析 SDK、AI 服務或跨 App 追蹤工具。"] },
          { title: "7. 支援溝通", paragraphs: ["如果你主動透過電子郵件聯絡我們，我們會處理你在郵件中提供的電子郵件地址、問題描述和附件，僅用於回覆、排查問題和保留必要溝通記錄。請勿傳送 Apple ID 密碼、付款憑證或未遮蔽的敏感財務截圖。", "支援資訊不會出售或用於廣告。除非法律要求或處理你的請求所必需，我們不會向其他方揭露。"] },
          { title: "8. 資料控制、保留與刪除", paragraphs: ["你可以在 App 內修改或刪除單筆記錄。你也可以依照 <a href=\"{deleteURL}\">帳號與資料刪除說明</a> 刪除本機資料，並在已啟用 iCloud 時嘗試刪除 Pockee 的 iCloud 私有記錄。", "本機資料會保留到你修改、刪除、清除 App 資料或移除 App。私有 iCloud 資料會保留到你在 App 中刪除、透過 Apple 管理，或 Apple 依其政策處理。支援郵件會在解決問題和履行必要義務所需的合理期間內保留。"] },
          { title: "9. 兒童隱私與安全", paragraphs: ["Pockee 不以 13 歲以下兒童為設計對象，也不會有意收集兒童個人資訊。若你認為兒童向我們傳送了個人資訊，請透過支援頁面聯絡。", "我們使用 iOS 沙盒、Apple 提供的安全傳輸和私有 CloudKit 資料庫降低風險，但任何儲存方式都無法保證絕對安全。請保護裝置密碼和 Apple ID，並謹慎展示包含金額的通知或截圖。"] },
          { title: "10. 政策更新與聯絡", paragraphs: ["若資料處理方式、服務提供者或功能範圍發生實質變化，我們會更新本政策和生效日期，並在需要時於 App 內提示。", "對本政策有疑問，請造訪 <a href=\"{supportURL}\">說明與支援</a> 或寄信至 <a href=\"mailto:5232@88.com\">5232@88.com</a>。"] }
        ]
      },
      terms: {
        eyebrow: "使用規則",
        title: "服務條款",
        intro: "這些條款說明你使用 Pockee 時的權利、責任與服務界線。",
        date: "2026 年 7 月 28 日",
        notice: "Pockee 是記錄和整理工具，不提供投資、理財、稅務、法律或其他專業建議。",
        sections: [
          { title: "1. 接受條款", paragraphs: ["下載、存取或使用 Pockee 即表示你同意本條款和 <a href=\"{privacyURL}\">隱私權政策</a>。若不同意，請停止使用並移除 App。", "除本條款外，Apple 的標準最終使用者授權協議（Standard EULA）適用於透過 App Store 取得的 Pockee；若兩者衝突，以適用法律和 Apple 平台規則要求為準。"] },
          { title: "2. 服務內容", paragraphs: ["Pockee 提供本機記帳、多個帳本、日曆與每月統計、願望和存錢記錄、預購提醒、資產餘額管理、可選 iCloud 備份及相關設定。", "我們可能為修正問題、提升安全性或適配系統而調整功能。不同裝置、地區、系統版本或 Apple 服務狀態可能影響功能可用性。"] },
          { title: "3. 你的責任", list: ["確認輸入的金額、分類、日期、帳戶餘額和其他內容準確、合法。", "妥善保管裝置、Apple ID 和存取憑證，並自行決定是否啟用 iCloud。", "在移除 App、換機或執行高風險操作前，視需要確認備份狀態。", "不得利用 Pockee 從事違法、詐欺、侵害他人權利，或干擾 App、CloudKit、StoreKit 和相關系統。"] },
          { title: "4. 非專業建議", paragraphs: ["Pockee 顯示的餘額、彙總、進度、提醒和統計均根據你輸入的資料與本機計算，僅供個人記錄和參考。它們不構成投資、財務規劃、會計、稅務、法律、信貸或其他專業建議，也不保證任何儲蓄或消費結果。重要決定應由你獨立核對，並在需要時諮詢合格專業人士。"] },
          { title: "5. 一次性會員與付款", paragraphs: ["Pockee 的輕量永久會員為一次性非消耗型 App 內購買，解鎖目前頁面列明的會員權益。實際售價、稅費、幣別、付款、退款和家人共享資格以 Apple App Store 顯示及其規則為準。", "購買由 Apple 處理。你可以使用購買時的同一 Apple ID 在 App 內還原符合條件的購買。「永久」指該產品在 Pockee 持續提供並受支援期間無需重複購買，不表示任何功能、系統或線上服務永遠不變或不中斷。"] },
          { title: "6. 本機資料與 iCloud", paragraphs: ["Pockee 預設將資料儲存在裝置本機。可選 iCloud 功能依賴你的 Apple ID、iCloud 設定、網路、儲存空間、CloudKit 狀態和會員資格。同步可能延遲、衝突或失敗。", "你應在刪除、換機或還原前核對資料。在法律允許的最大範圍內，我們不對因誤操作、裝置故障、系統更新、Apple 服務異常或未完成備份造成的資料遺失負責。"] },
          { title: "7. 智慧財產權", paragraphs: ["Pockee 的軟體、介面、原創圖像、名稱、文字和其他受保護內容歸其權利人所有。條款僅授予你為個人、非商業目的使用 App 的有限、可撤銷、不可轉讓權利。未經許可，不得複製、出售、出租、反向工程、規避技術限制或製作混淆性衍生產品，但適用法律明確允許者除外。"] },
          { title: "8. 免責聲明與責任限制", paragraphs: ["在適用法律允許的範圍內，Pockee 按「現狀」和「可用」提供，不承諾無錯誤、不中斷或完全符合每位使用者的需求。對因使用或無法使用 App 產生的間接、附帶、特殊或後果性損失，我們在法律允許範圍內不承擔責任。", "某些司法管轄區不允許排除特定保證或限制責任，此時相應限制僅在當地法律允許的最大範圍內適用。"] },
          { title: "9. 更新、終止與聯絡", paragraphs: ["我們可能為反映產品或法律變化更新本條款。更新內容會發布於本頁並修改生效日期。若重大變化需要額外同意，我們會依適用規則處理。", "你可以隨時停止使用並移除 App。有關條款、購買或服務的問題，請造訪 <a href=\"{supportURL}\">說明與支援</a>。"] }
        ]
      },
      support: {
        eyebrow: "我們可以協助你",
        title: "說明與支援",
        intro: "遇到使用、購買、備份或資料問題時，可透過以下方式聯絡 Pockee。",
        date: "2026 年 7 月 28 日",
        notice: "為保護隱私，請勿傳送 Apple ID 密碼、驗證碼、完整付款資訊或未遮蔽的敏感帳單截圖。",
        sections: [
          { title: "聯絡支援", paragraphs: ["電子郵件：<a href=\"mailto:5232@88.com\">5232@88.com</a>", "建議在郵件中寫明 Pockee 版本、iOS 版本、裝置型號、問題頁面、重現步驟和預期結果。截圖請先遮蔽真實金額、姓名和其他敏感資訊。"], actions: [{ label: "傳送支援郵件", href: "mailto:5232@88.com?subject=Pockee%20支援" }] },
          { title: "創作者合作 / 內容評測", paragraphs: ["合作推廣、內容評測和上架意見可寄信至 <a href=\"mailto:5232@88.com\">5232@88.com</a>，或在微信搜尋 <strong>ycbhsz</strong>。請在開頭註明「Pockee 合作」。"] },
          { title: "資料儲存在哪裡？", paragraphs: ["Pockee 預設儲存在目前裝置本機。符合會員資格、連接 Apple ID 並主動使用備份或還原時，資料會進入你自己的 iCloud 私有資料庫，開發者無法直接查看。換機或移除 App 前請確認備份狀態。"] },
          { title: "如何購買或還原會員？", paragraphs: ["在「我的」頁面開啟輕量永久會員頁面，即可查看 App Store 返回的本地化價格並購買。還原時請登入購買所用的同一 Apple ID，然後點選「還原購買」。付款與退款由 Apple 處理。"] },
          { title: "提醒為什麼沒有出現？", paragraphs: ["請確認 App 內提醒開關、日期和時間正確，並在 iOS「設定 > 通知 > Pockee」中允許通知。低耗電模式、專注模式和系統通知摘要也可能改變通知出現方式。預購提醒與每日記帳提醒互相獨立。"] },
          { title: "如何刪除資料？", paragraphs: ["你可以刪除單筆記錄，也可以在 App 內刪除帳號與資料。具體路徑、刪除範圍和 Apple 購買記錄說明請查看 <a href=\"{deleteURL}\">帳號與資料刪除</a>。"] }
        ]
      },
      deleteAccount: {
        eyebrow: "你的資料由你控制",
        title: "帳號與資料刪除",
        intro: "你可以直接在 Pockee 內刪除本機身分、記錄和可存取的 iCloud 私有資料。",
        date: "2026 年 7 月 28 日",
        notice: "刪除操作無法復原。請先確認是否需要備份，並閱讀確認頁列出的刪除範圍。",
        sections: [
          { title: "1. 在 App 內發起刪除", paragraphs: ["目前版本的操作路徑："], ordered: true, list: ["開啟 Pockee，進入「我的」。", "點選右上角設定按鈕，進入「帳號」。", "展開「更多帳號操作」。", "選擇「刪除帳號與資料」，閱讀說明並確認。"] },
          { title: "2. 刪除哪些內容", paragraphs: ["確認後，Pockee 會清除目前裝置中的登入身分、本機帳本與交易、願望與存錢記錄、預購項目、資產帳戶、草稿、提醒和偏好設定。", "如果你已透過 Apple 登入並使用 iCloud，App 還會嘗試刪除 Pockee 在你 iCloud 私有資料庫中的記錄。網路或 iCloud 服務異常時，刪除可能失敗；App 會提示結果，你可在網路恢復後重試。"] },
          { title: "3. 不會刪除哪些內容", paragraphs: ["此操作不會刪除你的 Apple ID、其他 App 資料或 Apple 管理的 App Store 購買記錄，也不會自動申請退款。購買記錄與退款請透過 Apple 的購買記錄和支援管道管理。", "僅移除 Pockee 通常會移除本機資料，但不保證刪除先前儲存到 iCloud 的私有記錄。若要完整處理，請優先使用 App 內「刪除帳號與資料」。"] },
          { title: "4. 停止使用 Apple 登入", paragraphs: ["你還可以在 iOS「設定 > Apple ID > 登入與安全性 > 使用 Apple 登入」中找到 Pockee 並停止使用。不同系統版本的選單名稱可能略有差異。停止 Apple 登入不會取代 App 內的資料刪除流程。"] },
          { title: "5. 無法使用 App 時", paragraphs: ["如果無法開啟 App 或刪除流程持續出錯，請寄信說明情況。由於開發者無法直接瀏覽你的 iCloud 私有資料庫，我們會提供排查與操作指引，而不會要求你的 Apple ID 密碼或驗證碼。"], actions: [{ label: "聯絡刪除支援", href: "mailto:5232@88.com?subject=Pockee%20資料刪除請求" }, { label: "返回隱私權政策", href: "{privacyURL}" }] }
        ]
      }
    }
  },
  "en": {
    shared: {
      languageLabel: "Language",
      effectiveLabel: "Effective date",
      navLabel: "Legal and support pages",
      navPrivacy: "Privacy Policy",
      navTerms: "Terms of Service",
      navSupport: "Help & Support",
      navDelete: "Account & Data Deletion"
    },
    pages: {
      privacy: {
        eyebrow: "Privacy and data",
        title: "Privacy Policy",
        intro: "Pockee follows a local-first data approach. This policy explains what the current release processes, where your data is stored, and how you can control it.",
        date: "July 28, 2026",
        notice: "In short: Pockee currently contains no advertising, third-party analytics, or cross-app tracking. Your financial records stay on your device by default and enter your private iCloud database only when you choose to use that feature.",
        sections: [
          { title: "1. Scope", paragraphs: ["This policy applies to the Pockee iOS app and its public privacy, support, and deletion pages. It reflects the features actually available in the current public release, including ledgers, wishes, saving jars, prepurchase reminders, asset accounts, notifications, local storage, Sign in with Apple, and optional iCloud backup."] },
          { title: "2. Data You Create in the App", paragraphs: ["To provide features you choose to use, Pockee processes and stores the following on your device:"], list: ["Ledgers and entries: income or expense amounts, categories or custom categories, date and time, notes, and selected ledger.", "Wishes and saving records: wish name, target and saved amounts, planned duration, deposit or withdrawal history, and an optional image you select.", "Prepurchase items and reminders: planned item, planned date, advance interval, and reminder time.", "Asset accounts: account name, type, balance, and note. Asset balances are maintained independently and are not automatically tied to ledger entries.", "Preferences: language, currency, appearance, amount visibility, reminder settings, avatar, and other interface preferences."] },
          { title: "3. Sign in with Apple", paragraphs: ["You can use local mode without signing in. If you choose Sign in with Apple, Apple may provide an app-specific user identifier and, on first authorization, a name or email address you agree to share. Pockee stores these details locally to show your sign-in state and identify the iCloud backup identity.", "The developer does not operate a separate account server and does not use this information for advertising, marketing profiles, or cross-app tracking. You can stop using Sign in with Apple for Pockee in your Apple ID settings."] },
          { title: "4. Local Storage and iCloud", paragraphs: ["Data is stored on your device by default. Removing the app, clearing its data, or losing the device may make local-only data unrecoverable.", "When you have eligible membership access, connect an Apple ID, and explicitly back up or restore, Pockee uses Apple CloudKit to store app data in your private iCloud database. That private database is controlled by your Apple ID. The developer cannot browse your ledgers, wishes, assets, or images stored there.", "iCloud availability, retention, and security are also subject to Apple's terms, settings, storage limits, and service status."] },
          { title: "5. Images, Notifications, and Permissions", paragraphs: ["When you select an image for a wish, Pockee reads only the image you explicitly choose through the system photo picker. It does not request access to browse your entire photo library.", "If you enable daily bookkeeping or prepurchase reminders, Pockee requests notification permission and schedules local notifications on your device. Reminder content may appear on the Lock Screen. You can disable notifications in Pockee or iOS Settings.", "Pockee does not request precise location, contacts, microphone, or advertising identifier access."] },
          { title: "6. Purchases and Apple Services", paragraphs: ["Membership purchases and restoration are processed by Apple StoreKit and the App Store. The developer does not receive your card number or full payment credentials. Apple may provide product, transaction status, and refund status information as needed under its policies.", "The current version also uses Apple-provided Sign in with Apple, iCloud CloudKit, the photo picker, and local notifications. Pockee currently integrates no advertising SDK, third-party analytics SDK, AI service, or cross-app tracking tool."] },
          { title: "7. Support Communications", paragraphs: ["If you contact us by email, we process the email address, issue description, and attachments you provide only to respond, troubleshoot, and retain necessary support records. Do not send your Apple ID password, payment credentials, or unredacted sensitive financial screenshots.", "Support information is not sold or used for advertising. We do not disclose it to others unless required by law or necessary to handle your request."] },
          { title: "8. Control, Retention, and Deletion", paragraphs: ["You can edit or delete individual records in the app. You can also follow the <a href=\"{deleteURL}\">Account & Data Deletion</a> instructions to remove local data and, when iCloud has been used, ask the app to delete its private iCloud records.", "Local data remains until you edit or delete it, clear app data, or uninstall the app. Private iCloud data remains until you delete it in the app, manage it through Apple, or Apple handles it under its policies. Support emails are kept for a reasonable period needed to resolve the issue and meet necessary obligations."] },
          { title: "9. Children and Security", paragraphs: ["Pockee is not designed for children under 13, and we do not knowingly collect children's personal information. If you believe a child sent us personal information, contact us through the support page.", "We use the iOS sandbox, Apple-provided secure transport, and private CloudKit databases to reduce risk, but no storage method can guarantee absolute security. Protect your device passcode and Apple ID, and take care when showing notifications or screenshots containing amounts."] },
          { title: "10. Updates and Contact", paragraphs: ["If our data practices, providers, or feature scope change materially, we will update this policy and its effective date and provide in-app notice when required.", "Questions about this policy can be sent through <a href=\"{supportURL}\">Help & Support</a> or by email to <a href=\"mailto:5232@88.com\">5232@88.com</a>."] }
        ]
      },
      terms: {
        eyebrow: "Rules for use",
        title: "Terms of Service",
        intro: "These terms explain your rights, responsibilities, and the boundaries of the Pockee service.",
        date: "July 28, 2026",
        notice: "Pockee is a record-keeping and organization tool. It does not provide investment, financial planning, tax, legal, or other professional advice.",
        sections: [
          { title: "1. Acceptance", paragraphs: ["By downloading, accessing, or using Pockee, you agree to these Terms and the <a href=\"{privacyURL}\">Privacy Policy</a>. If you do not agree, stop using and remove the app.", "Apple's Standard End User License Agreement (Standard EULA) also applies to Pockee obtained through the App Store. If provisions conflict, applicable law and Apple platform requirements control to the extent required."] },
          { title: "2. Service", paragraphs: ["Pockee provides local bookkeeping, multiple ledgers, calendar and monthly summaries, wishes and saving records, prepurchase reminders, independent asset balance management, optional iCloud backup, and related settings.", "We may adjust features to fix issues, improve security, or support system changes. Availability can vary by device, region, operating system version, and Apple service status."] },
          { title: "3. Your Responsibilities", list: ["Ensure that amounts, categories, dates, account balances, and other information you enter are accurate and lawful.", "Protect your device, Apple ID, and access credentials, and decide whether to enable iCloud.", "Check backup status before removing the app, changing devices, or performing a high-risk action.", "Do not use Pockee for illegal, fraudulent, or rights-infringing activity, or interfere with the app, CloudKit, StoreKit, or related systems."] },
          { title: "4. No Professional Advice", paragraphs: ["Balances, summaries, progress, reminders, and statistics shown by Pockee are based on your entries and local calculations and are for personal record-keeping only. They are not investment, financial planning, accounting, tax, legal, credit, or other professional advice and do not guarantee any saving or spending result. Independently verify important decisions and consult a qualified professional when appropriate."] },
          { title: "5. One-Time Membership and Payment", paragraphs: ["Pockee's Lightweight Lifetime Membership is a one-time, non-consumable in-app purchase that unlocks the benefits described on the purchase screen. Actual price, taxes, currency, payment, refunds, and Family Sharing eligibility are governed by the Apple App Store display and rules.", "Apple processes purchases. You may restore an eligible purchase in the app using the same Apple ID used to buy it. “Lifetime” means no repeat payment is required while that product remains offered and supported by Pockee; it does not promise that any feature, system, or online service will remain unchanged or uninterrupted forever."] },
          { title: "6. Local Data and iCloud", paragraphs: ["Pockee stores data locally by default. Optional iCloud features depend on your Apple ID, iCloud settings, network, storage, CloudKit status, and membership eligibility. Sync may be delayed, conflict, or fail.", "Review your data before deletion, device changes, or restoration. To the maximum extent permitted by law, we are not responsible for loss caused by user error, device failure, system updates, Apple service issues, or incomplete backups."] },
          { title: "7. Intellectual Property", paragraphs: ["Pockee's software, interface, original artwork, name, text, and other protected material belong to their respective rights holders. These Terms grant only a limited, revocable, non-transferable right to use the app for personal, non-commercial purposes. Unless applicable law expressly permits it, you may not copy, sell, rent, reverse engineer, bypass technical limits, or create confusing derivative products without permission."] },
          { title: "8. Disclaimers and Limits", paragraphs: ["To the extent permitted by law, Pockee is provided “as is” and “as available,” without a promise that it will be error-free, uninterrupted, or fit every user's needs. We are not liable for indirect, incidental, special, or consequential losses arising from use or inability to use the app to the extent the law permits.", "Some jurisdictions do not allow certain warranty exclusions or liability limits. In those places, the limits apply only to the maximum extent permitted by local law."] },
          { title: "9. Updates, Termination, and Contact", paragraphs: ["We may update these Terms to reflect product or legal changes. Updates will be posted here with a revised effective date. If a material change requires additional consent, we will handle it under applicable rules.", "You may stop using and remove the app at any time. For questions about the Terms, purchases, or service, visit <a href=\"{supportURL}\">Help & Support</a>."] }
        ]
      },
      support: {
        eyebrow: "We can help",
        title: "Help & Support",
        intro: "Contact Pockee if you have a question about use, purchases, backup, or data.",
        date: "July 28, 2026",
        notice: "To protect your privacy, never send an Apple ID password, verification code, complete payment information, or an unredacted screenshot containing sensitive financial details.",
        sections: [
          { title: "Contact Support", paragraphs: ["Email: <a href=\"mailto:5232@88.com\">5232@88.com</a>", "Include the Pockee version, iOS version, device model, affected screen, steps to reproduce, and expected result. Redact real amounts, names, and other sensitive information from screenshots."], actions: [{ label: "Email Support", href: "mailto:5232@88.com?subject=Pockee%20Support" }] },
          { title: "Creator Partnerships / Reviews", paragraphs: ["For partnerships, content reviews, promotional collaboration, or App Store launch feedback, email <a href=\"mailto:5232@88.com\">5232@88.com</a> or search WeChat for <strong>ycbhsz</strong>. Start your message with “Pockee collaboration.”"] },
          { title: "Where is my data stored?", paragraphs: ["Pockee stores data on the current device by default. When you have eligible membership access, connect an Apple ID, and explicitly back up or restore, data enters your private iCloud database, which the developer cannot directly browse. Check backup status before changing devices or removing the app."] },
          { title: "How do I purchase or restore membership?", paragraphs: ["Open Lightweight Lifetime Membership from the My tab to see the localized price returned by the App Store and purchase. To restore, sign in with the same Apple ID used for the purchase and tap Restore Purchases. Apple handles payment and refunds."] },
          { title: "Why did a reminder not appear?", paragraphs: ["Check the reminder switch, date, and time in Pockee, then allow notifications in iOS Settings > Notifications > Pockee. Low Power Mode, Focus, and Notification Summary can also affect delivery. Prepurchase and daily bookkeeping reminders are independent."] },
          { title: "How do I delete data?", paragraphs: ["You can delete individual records or delete your account and data in the app. See <a href=\"{deleteURL}\">Account & Data Deletion</a> for the exact path, deletion scope, and Apple purchase-record details."] }
        ]
      },
      deleteAccount: {
        eyebrow: "Your data, your control",
        title: "Account & Data Deletion",
        intro: "You can delete your local identity, records, and accessible private iCloud data directly in Pockee.",
        date: "July 28, 2026",
        notice: "Deletion cannot be undone. Confirm whether you need a backup and read the deletion scope shown on the confirmation screen first.",
        sections: [
          { title: "1. Start Deletion in the App", paragraphs: ["Current path:"], ordered: true, list: ["Open Pockee and go to My.", "Tap the settings button in the top-right corner, then open Account.", "Expand More Account Actions.", "Choose Delete Account and Data, review the explanation, and confirm."] },
          { title: "2. What Is Deleted", paragraphs: ["After confirmation, Pockee clears the sign-in identity, local ledgers and entries, wishes and saving records, prepurchase items, asset accounts, drafts, reminders, and preferences from the current device.", "If you signed in with Apple and used iCloud, the app also attempts to delete Pockee records from your private iCloud database. Deletion may fail during a network or iCloud service issue. Pockee reports the result so you can retry when service is restored."] },
          { title: "3. What Is Not Deleted", paragraphs: ["This action does not delete your Apple ID, other apps' data, or App Store purchase history managed by Apple, and it does not automatically request a refund. Manage purchase history and refunds through Apple's purchase and support channels.", "Simply uninstalling Pockee normally removes local data but does not guarantee removal of private records previously stored in iCloud. Use Delete Account and Data in the app when possible."] },
          { title: "4. Stop Using Sign in with Apple", paragraphs: ["You can also find Pockee in iOS Settings > Apple ID > Sign-In & Security > Sign in with Apple and stop using it. Menu names can vary by system version. Stopping Sign in with Apple does not replace the in-app data deletion process."] },
          { title: "5. If You Cannot Use the App", paragraphs: ["If the app will not open or deletion repeatedly fails, email us with the details. Because the developer cannot directly browse your private iCloud database, we will provide troubleshooting and instructions and will never ask for your Apple ID password or verification code."], actions: [{ label: "Contact Deletion Support", href: "mailto:5232@88.com?subject=Pockee%20Data%20Deletion" }, { label: "Back to Privacy Policy", href: "{privacyURL}" }] }
        ]
      }
    }
  },
  "ja": {
    shared: {
      languageLabel: "言語",
      effectiveLabel: "発効日",
      navLabel: "法的情報とサポート",
      navPrivacy: "プライバシーポリシー",
      navTerms: "利用規約",
      navSupport: "ヘルプとサポート",
      navDelete: "アカウントとデータの削除"
    },
    pages: {
      privacy: {
        eyebrow: "プライバシーとデータ",
        title: "プライバシーポリシー",
        intro: "Pockee はローカル優先のデータ方式を採用しています。本ポリシーでは、現在の公開版が取り扱う情報、保存場所、および管理方法を説明します。",
        date: "2026年7月28日",
        notice: "要約：現在の Pockee には広告、第三者分析、App 間トラッキングはありません。財務記録は標準で端末内に保存され、あなたが明示的に利用した場合のみ、あなたの iCloud プライベートデータベースに保存されます。",
        sections: [
          { title: "1. 適用範囲", paragraphs: ["本ポリシーは Pockee iOS App と、プライバシー、サポート、削除に関する公開ページに適用されます。帳簿、願い、貯金記録、購入予定リマインダー、資産口座、通知、ローカル保存、Apple でサインイン、任意の iCloud バックアップなど、現在公開中の機能を対象とします。"] },
          { title: "2. App で作成するデータ", paragraphs: ["選択した機能を提供するため、Pockee は次の情報を端末内で処理し保存します。"], list: ["帳簿と取引：収入・支出額、カテゴリまたはカスタムカテゴリ、日時、メモ、選択した帳簿。", "願いと貯金記録：名称、目標額、貯金額、予定期間、入出金履歴、任意で選択した画像。", "購入予定とリマインダー：品目、予定日、事前通知の日数、通知時刻。", "資産口座：口座名、種類、残高、メモ。資産残高は独立して管理され、帳簿取引と自動的には連動しません。", "設定：言語、通貨、外観、金額の表示・非表示、通知、アバターなど。"] },
          { title: "3. Apple でサインイン", paragraphs: ["サインインせずにローカルモードを利用できます。Apple でサインインを選択すると、Apple は Pockee 専用のユーザー識別子と、初回承認時に共有を許可した名前またはメールアドレスを提供する場合があります。Pockee はサインイン状態と iCloud バックアップの識別のため、これらを端末内に保存します。", "開発者は独自のアカウントサーバーを運用せず、この情報を広告、マーケティングプロファイル、App 間トラッキングに使用しません。Apple ID 設定で Pockee の Apple サインインを停止できます。"] },
          { title: "4. ローカル保存と iCloud", paragraphs: ["データは標準で端末内に保存されます。App の削除、データ消去、端末の紛失・故障により、ローカルのみのデータは復元できない場合があります。", "対象のメンバーシップを利用し、Apple ID に接続して明示的にバックアップまたは復元した場合、Pockee は Apple CloudKit を利用し、あなたの iCloud プライベートデータベースに App データを保存します。このデータベースはあなたの Apple ID により管理され、開発者は帳簿、願い、資産、画像の内容を閲覧できません。", "iCloud の可用性、保持、安全性には Apple の規約、設定、容量、サービス状況も適用されます。"] },
          { title: "5. 画像、通知、権限", paragraphs: ["願いに画像を設定する場合、Pockee はシステムの写真選択画面であなたが明示的に選択した画像のみを読み込みます。写真ライブラリ全体の閲覧権限は要求しません。", "毎日の記帳または購入予定リマインダーを有効にすると、通知権限を要求し、端末上でローカル通知を設定します。内容がロック画面に表示される場合があります。Pockee または iOS 設定で無効にできます。", "Pockee は正確な位置情報、連絡先、マイク、広告識別子へのアクセスを要求しません。"] },
          { title: "6. 購入と Apple サービス", paragraphs: ["メンバーシップの購入と復元は Apple StoreKit と App Store が処理します。開発者はカード番号や完全な支払認証情報を受け取りません。Apple はそのポリシーに基づき、商品、取引状態、返金状態など必要な情報を提供する場合があります。", "現在の版は Apple でサインイン、iCloud CloudKit、写真選択、ローカル通知も利用します。広告 SDK、第三者分析 SDK、AI サービス、App 間トラッキングツールは組み込まれていません。"] },
          { title: "7. サポート連絡", paragraphs: ["メールでお問い合わせいただいた場合、返信、調査、必要な記録の保持のために、送信されたメールアドレス、問題の説明、添付ファイルを処理します。Apple ID のパスワード、支払情報、未加工の機密な財務スクリーンショットは送らないでください。", "サポート情報を販売または広告利用することはありません。法令で必要な場合または依頼の処理に必要な場合を除き、他者へ開示しません。"] },
          { title: "8. 管理、保持、削除", paragraphs: ["App 内で各記録を編集または削除できます。<a href=\"{deleteURL}\">アカウントとデータの削除</a>に従ってローカルデータを削除し、iCloud を利用している場合はプライベート iCloud 記録の削除を App に依頼できます。", "ローカルデータは編集・削除、App データの消去、またはアンインストールまで保持されます。iCloud データは App 内で削除する、Apple で管理する、または Apple がポリシーに従って処理するまで保持されます。サポートメールは問題解決と必要な義務のため合理的な期間保持されます。"] },
          { title: "9. 子どもとセキュリティ", paragraphs: ["Pockee は13歳未満の子ども向けには設計されておらず、子どもの個人情報を意図的に収集しません。子どもが情報を送信したと思われる場合はサポートページからご連絡ください。", "iOS サンドボックス、Apple の安全な通信、プライベート CloudKit データベースでリスクを低減しますが、絶対的な安全を保証できる保存方法はありません。端末のパスコードと Apple ID を保護し、金額を含む通知や画像の共有にご注意ください。"] },
          { title: "10. 更新とお問い合わせ", paragraphs: ["データ処理、サービス提供者、機能範囲に重要な変更がある場合、本ポリシーと発効日を更新し、必要に応じて App 内でお知らせします。", "ご質問は <a href=\"{supportURL}\">ヘルプとサポート</a>、または <a href=\"mailto:5232@88.com\">5232@88.com</a> までお寄せください。"] }
        ]
      },
      terms: {
        eyebrow: "利用ルール",
        title: "利用規約",
        intro: "本規約は Pockee を利用する際の権利、責任、サービスの範囲を定めます。",
        date: "2026年7月28日",
        notice: "Pockee は記録・整理ツールであり、投資、資産運用、税務、法律、その他の専門的助言を提供しません。",
        sections: [
          { title: "1. 規約への同意", paragraphs: ["Pockee をダウンロード、アクセス、使用することで、本規約と <a href=\"{privacyURL}\">プライバシーポリシー</a>に同意したものとみなされます。同意しない場合は利用を停止し App を削除してください。", "App Store から取得した Pockee には Apple の標準エンドユーザー使用許諾契約（Standard EULA）も適用されます。矛盾する場合、適用法および Apple のプラットフォーム要件が必要な範囲で優先します。"] },
          { title: "2. サービス内容", paragraphs: ["Pockee はローカル記帳、複数帳簿、カレンダーと月次集計、願いと貯金記録、購入予定リマインダー、独立した資産残高管理、任意の iCloud バックアップ、および関連設定を提供します。", "不具合修正、安全性向上、システム対応のため機能を調整する場合があります。端末、地域、OS 版、Apple サービス状況により利用可能性が異なる場合があります。"] },
          { title: "3. 利用者の責任", list: ["入力する金額、カテゴリ、日付、口座残高などが正確かつ合法であることを確認してください。", "端末、Apple ID、認証情報を保護し、iCloud を利用するか判断してください。", "App の削除、機種変更、重要な操作の前に必要に応じてバックアップ状態を確認してください。", "違法、詐欺、権利侵害に利用したり、App、CloudKit、StoreKit、関連システムを妨害したりしないでください。"] },
          { title: "4. 専門的助言ではありません", paragraphs: ["Pockee が表示する残高、集計、進捗、通知、統計は入力データとローカル計算に基づく個人記録用の情報です。投資、財務計画、会計、税務、法律、信用その他の専門的助言ではなく、貯蓄や支出の結果を保証しません。重要な判断は自ら確認し、必要に応じて有資格者へ相談してください。"] },
          { title: "5. 買い切りメンバーシップと支払い", paragraphs: ["Pockee の軽量永久メンバーシップは、購入画面に記載された特典を解除する1回限りの非消耗型 App 内課金です。価格、税、通貨、支払い、返金、ファミリー共有の可否は App Store の表示と規則に従います。", "購入は Apple が処理します。購入時と同じ Apple ID を使い、対象の購入を App 内で復元できます。「永久」とは Pockee が当該商品を提供・サポートしている間は再購入が不要という意味で、機能やオンラインサービスが永久に不変・無停止であることを保証するものではありません。"] },
          { title: "6. ローカルデータと iCloud", paragraphs: ["Pockee は標準でデータを端末内に保存します。任意の iCloud 機能は Apple ID、iCloud 設定、ネットワーク、容量、CloudKit の状態、メンバー資格に依存し、同期が遅延、競合、失敗する場合があります。", "削除、機種変更、復元前にデータを確認してください。法律で認められる最大範囲で、誤操作、端末故障、OS 更新、Apple サービス障害、未完了のバックアップによる損失について責任を負いません。"] },
          { title: "7. 知的財産", paragraphs: ["Pockee のソフトウェア、UI、オリジナル画像、名称、文章その他の保護対象は各権利者に帰属します。本規約は個人的・非商用目的で App を利用する限定的、取消可能、譲渡不能な権利のみを付与します。法律で明示的に許可される場合を除き、許可なく複製、販売、貸与、リバースエンジニアリング、技術制限の回避、紛らわしい派生製品の作成はできません。"] },
          { title: "8. 免責と責任制限", paragraphs: ["適用法で認められる範囲で、Pockee は「現状有姿」かつ「提供可能な範囲」で提供され、無誤動作、無停止、全利用者への適合を保証しません。App の利用または利用不能に起因する間接的、付随的、特別、結果的損害について、法令で認められる範囲で責任を負いません。", "一部地域では保証の除外や責任制限が認められないため、その場合は現地法で許される最大範囲に限り適用されます。"] },
          { title: "9. 更新、終了、お問い合わせ", paragraphs: ["製品または法令の変更を反映するため本規約を更新する場合があります。更新版と発効日は本ページに掲載します。重要な変更に追加同意が必要な場合は適用規則に従います。", "いつでも利用を停止し App を削除できます。規約、購入、サービスに関するご質問は <a href=\"{supportURL}\">ヘルプとサポート</a>をご利用ください。"] }
        ]
      },
      support: {
        eyebrow: "サポートします",
        title: "ヘルプとサポート",
        intro: "利用、購入、バックアップ、データに関する問題は Pockee へお問い合わせください。",
        date: "2026年7月28日",
        notice: "プライバシー保護のため、Apple ID のパスワード、確認コード、完全な支払情報、機密な金額を隠していない画像は送らないでください。",
        sections: [
          { title: "サポートへの連絡", paragraphs: ["メール：<a href=\"mailto:5232@88.com\">5232@88.com</a>", "Pockee のバージョン、iOS のバージョン、端末、問題の画面、再現手順、期待する結果を記載してください。画像では実際の金額、氏名、機密情報を隠してください。"], actions: [{ label: "サポートへメール", href: "mailto:5232@88.com?subject=Pockee%20Support" }] },
          { title: "クリエイター提携 / コンテンツレビュー", paragraphs: ["提携、コンテンツレビュー、プロモーション、公開に関するフィードバックは <a href=\"mailto:5232@88.com\">5232@88.com</a> へメールするか、WeChat で <strong>ycbhsz</strong> を検索してください。冒頭に「Pockee collaboration」と記載してください。"] },
          { title: "データはどこに保存されますか？", paragraphs: ["標準では現在の端末内に保存されます。対象メンバーシップを利用し、Apple ID に接続して明示的にバックアップまたは復元すると、開発者が直接閲覧できないあなたの iCloud プライベートデータベースに保存されます。機種変更や App 削除前にバックアップ状態を確認してください。"] },
          { title: "購入・復元方法", paragraphs: ["「マイ」タブから軽量永久メンバーシップを開くと、App Store が返す現地価格を確認して購入できます。復元時は購入に使用した同じ Apple ID でサインインし、「購入を復元」をタップしてください。支払いと返金は Apple が処理します。"] },
          { title: "通知が届かない場合", paragraphs: ["Pockee の通知スイッチ、日付、時刻を確認し、iOS「設定 > 通知 > Pockee」で通知を許可してください。低電力モード、集中モード、通知要約も配信方法に影響します。購入予定通知と毎日の記帳通知は独立しています。"] },
          { title: "データを削除するには？", paragraphs: ["個別記録の削除、または App 内でアカウントとデータ全体の削除ができます。手順、削除範囲、Apple の購入履歴については <a href=\"{deleteURL}\">アカウントとデータの削除</a>をご確認ください。"] }
        ]
      },
      deleteAccount: {
        eyebrow: "データはあなたの管理下に",
        title: "アカウントとデータの削除",
        intro: "Pockee 内でローカルの識別情報、記録、アクセス可能な iCloud プライベートデータを削除できます。",
        date: "2026年7月28日",
        notice: "削除は元に戻せません。必要なバックアップを確認し、確認画面に表示される削除範囲をお読みください。",
        sections: [
          { title: "1. App 内で削除を開始", paragraphs: ["現在の手順："], ordered: true, list: ["Pockee を開き、「マイ」に移動します。", "右上の設定ボタンをタップし、「アカウント」を開きます。", "「その他のアカウント操作」を展開します。", "「アカウントとデータを削除」を選び、説明を確認して実行します。"] },
          { title: "2. 削除される内容", paragraphs: ["確認後、現在の端末からサインイン識別情報、ローカル帳簿と取引、願いと貯金記録、購入予定、資産口座、下書き、通知、設定が削除されます。", "Apple でサインインし iCloud を利用している場合、App は iCloud プライベートデータベース内の Pockee 記録も削除しようとします。ネットワークや iCloud 障害時は失敗する場合があり、結果が表示されるため、復旧後に再試行できます。"] },
          { title: "3. 削除されない内容", paragraphs: ["Apple ID、他の App のデータ、Apple が管理する App Store 購入履歴は削除されず、自動返金も行われません。購入履歴と返金は Apple の購入・サポート窓口で管理してください。", "Pockee をアンインストールすると通常ローカルデータは削除されますが、以前 iCloud に保存したプライベート記録の削除は保証されません。可能な場合は App 内の削除機能を使用してください。"] },
          { title: "4. Apple でサインインを停止", paragraphs: ["iOS「設定 > Apple ID > サインインとセキュリティ > Apple でサインイン」で Pockee を選び、利用を停止することもできます。OS により名称が異なる場合があります。Apple サインインの停止は App 内のデータ削除の代わりにはなりません。"] },
          { title: "5. App を利用できない場合", paragraphs: ["App が開かない、または削除が繰り返し失敗する場合はメールで状況をお知らせください。開発者は iCloud プライベートデータベースを直接閲覧できないため、調査と操作手順を案内します。Apple ID のパスワードや確認コードを求めることはありません。"], actions: [{ label: "削除サポートへ連絡", href: "mailto:5232@88.com?subject=Pockee%20Data%20Deletion" }, { label: "プライバシーポリシーへ", href: "{privacyURL}" }] }
        ]
      }
    }
  },
  "ko": {
    shared: {
      languageLabel: "언어",
      effectiveLabel: "시행일",
      navLabel: "법률 및 지원 페이지",
      navPrivacy: "개인정보 처리방침",
      navTerms: "서비스 약관",
      navSupport: "도움말 및 지원",
      navDelete: "계정 및 데이터 삭제"
    },
    pages: {
      privacy: {
        eyebrow: "개인정보 및 데이터",
        title: "개인정보 처리방침",
        intro: "Pockee는 로컬 우선 데이터 방식을 사용합니다. 이 방침은 현재 공개 버전이 처리하는 정보, 저장 위치, 사용자가 이를 관리하는 방법을 설명합니다.",
        date: "2026년 7월 28일",
        notice: "요약: 현재 Pockee에는 광고, 제3자 분석 또는 앱 간 추적이 없습니다. 재무 기록은 기본적으로 기기에 저장되며 사용자가 직접 기능을 사용할 때만 개인 iCloud 데이터베이스에 저장됩니다.",
        sections: [
          { title: "1. 적용 범위", paragraphs: ["이 방침은 Pockee iOS 앱과 개인정보, 지원 및 삭제 관련 공개 페이지에 적용됩니다. 장부, 소원, 저축 기록, 사전 구매 알림, 자산 계정, 알림, 로컬 저장, Apple 로그인 및 선택적 iCloud 백업을 포함한 현재 공개 기능을 기준으로 합니다."] },
          { title: "2. 앱에서 만드는 데이터", paragraphs: ["사용자가 선택한 기능을 제공하기 위해 Pockee는 다음 정보를 기기에서 처리하고 저장합니다."], list: ["장부 및 거래: 수입·지출 금액, 카테고리 또는 사용자 지정 카테고리, 날짜와 시간, 메모, 선택한 장부.", "소원 및 저축 기록: 소원 이름, 목표 및 저축 금액, 계획 기간, 입출금 기록, 사용자가 선택한 이미지.", "사전 구매 및 알림: 계획한 항목, 예정일, 사전 알림 기간, 알림 시간.", "자산 계정: 계정 이름, 유형, 잔액, 메모. 자산 잔액은 독립적으로 관리되며 장부 거래와 자동 연결되지 않습니다.", "환경설정: 언어, 통화, 테마, 금액 숨김, 알림, 아바타 및 기타 화면 설정."] },
          { title: "3. Apple 로그인", paragraphs: ["로그인하지 않고 로컬 모드를 사용할 수 있습니다. Apple 로그인을 선택하면 Apple은 Pockee 전용 사용자 식별자와 최초 승인 시 사용자가 공유하기로 한 이름 또는 이메일을 제공할 수 있습니다. Pockee는 로그인 상태와 iCloud 백업 신원을 표시하기 위해 이를 기기에 저장합니다.", "개발자는 별도의 계정 서버를 운영하지 않으며 이 정보를 광고, 마케팅 프로필 또는 앱 간 추적에 사용하지 않습니다. Apple ID 설정에서 Pockee의 Apple 로그인을 중지할 수 있습니다."] },
          { title: "4. 로컬 저장 및 iCloud", paragraphs: ["데이터는 기본적으로 기기에 저장됩니다. 앱 삭제, 데이터 초기화 또는 기기 손상으로 로컬 전용 데이터가 복구되지 않을 수 있습니다.", "적격 멤버십을 보유하고 Apple ID를 연결한 뒤 명시적으로 백업 또는 복원하면 Pockee는 Apple CloudKit을 통해 앱 데이터를 사용자의 개인 iCloud 데이터베이스에 저장합니다. 이 데이터베이스는 Apple ID로 관리되며 개발자는 그 안의 장부, 소원, 자산 또는 이미지를 열람할 수 없습니다.", "iCloud의 사용 가능 여부, 보관 및 보안에는 Apple 약관, 설정, 저장 공간 및 서비스 상태도 적용됩니다."] },
          { title: "5. 이미지, 알림 및 권한", paragraphs: ["소원 이미지를 선택하면 Pockee는 시스템 사진 선택기에서 사용자가 명시적으로 선택한 이미지만 읽습니다. 전체 사진 보관함을 탐색하는 권한은 요청하지 않습니다.", "매일 장부 작성 또는 사전 구매 알림을 켜면 알림 권한을 요청하고 기기에 로컬 알림을 예약합니다. 알림 내용이 잠금 화면에 보일 수 있습니다. Pockee 또는 iOS 설정에서 끌 수 있습니다.", "Pockee는 정확한 위치, 연락처, 마이크 또는 광고 식별자 접근을 요청하지 않습니다."] },
          { title: "6. 구매 및 Apple 서비스", paragraphs: ["멤버십 구매와 복원은 Apple StoreKit과 App Store에서 처리합니다. 개발자는 카드 번호나 전체 결제 인증 정보를 받지 않습니다. Apple은 정책에 따라 제품, 거래 상태 및 환불 상태와 같은 필요한 정보를 제공할 수 있습니다.", "현재 버전은 Apple 로그인, iCloud CloudKit, 사진 선택기, 로컬 알림도 사용합니다. 광고 SDK, 제3자 분석 SDK, AI 서비스 또는 앱 간 추적 도구는 포함하지 않습니다."] },
          { title: "7. 지원 문의", paragraphs: ["이메일로 문의하면 답변, 문제 해결 및 필요한 기록 보관을 위해 사용자가 제공한 이메일 주소, 문제 설명 및 첨부 파일을 처리합니다. Apple ID 비밀번호, 결제 인증 정보 또는 민감한 금액이 가려지지 않은 스크린샷을 보내지 마세요.", "지원 정보는 판매하거나 광고에 사용하지 않습니다. 법률상 필요하거나 요청 처리에 필요한 경우를 제외하고 다른 사람에게 공개하지 않습니다."] },
          { title: "8. 관리, 보관 및 삭제", paragraphs: ["앱에서 개별 기록을 수정하거나 삭제할 수 있습니다. <a href=\"{deleteURL}\">계정 및 데이터 삭제</a> 안내에 따라 로컬 데이터를 지우고, iCloud를 사용한 경우 앱에서 개인 iCloud 기록 삭제를 시도할 수 있습니다.", "로컬 데이터는 사용자가 수정·삭제하거나 앱 데이터를 초기화 또는 앱을 제거할 때까지 보관됩니다. iCloud 데이터는 앱에서 삭제하거나 Apple을 통해 관리하거나 Apple 정책에 따라 처리될 때까지 보관됩니다. 지원 이메일은 문제 해결과 필요한 의무 이행을 위한 합리적인 기간 동안 보관됩니다."] },
          { title: "9. 아동 및 보안", paragraphs: ["Pockee는 만 13세 미만 아동을 대상으로 설계되지 않았으며 아동의 개인정보를 고의로 수집하지 않습니다. 아동이 정보를 보냈다고 생각되면 지원 페이지로 연락해 주세요.", "iOS 샌드박스, Apple의 보안 전송 및 개인 CloudKit 데이터베이스로 위험을 줄이지만 어떤 저장 방식도 절대적인 보안을 보장할 수 없습니다. 기기 암호와 Apple ID를 보호하고 금액이 포함된 알림이나 이미지를 공유할 때 주의하세요."] },
          { title: "10. 업데이트 및 문의", paragraphs: ["데이터 처리, 서비스 제공자 또는 기능 범위가 크게 변경되면 이 방침과 시행일을 갱신하고 필요한 경우 앱에서 안내합니다.", "문의는 <a href=\"{supportURL}\">도움말 및 지원</a> 또는 <a href=\"mailto:5232@88.com\">5232@88.com</a>으로 보내 주세요."] }
        ]
      },
      terms: {
        eyebrow: "이용 규칙",
        title: "서비스 약관",
        intro: "이 약관은 Pockee 사용에 관한 권리, 책임 및 서비스 범위를 설명합니다.",
        date: "2026년 7월 28일",
        notice: "Pockee는 기록 및 정리 도구이며 투자, 재무 계획, 세무, 법률 또는 기타 전문 자문을 제공하지 않습니다.",
        sections: [
          { title: "1. 약관 동의", paragraphs: ["Pockee를 다운로드, 접속 또는 사용하면 이 약관과 <a href=\"{privacyURL}\">개인정보 처리방침</a>에 동의하는 것입니다. 동의하지 않으면 사용을 중단하고 앱을 삭제하세요.", "App Store에서 받은 Pockee에는 Apple의 표준 최종 사용자 사용권 계약(Standard EULA)도 적용됩니다. 조항이 충돌하면 관련 법률 및 Apple 플랫폼 요구사항이 필요한 범위에서 우선합니다."] },
          { title: "2. 서비스", paragraphs: ["Pockee는 로컬 장부, 여러 장부, 달력 및 월간 요약, 소원과 저축 기록, 사전 구매 알림, 독립적인 자산 잔액 관리, 선택적 iCloud 백업 및 관련 설정을 제공합니다.", "오류 수정, 보안 개선 또는 시스템 변경 지원을 위해 기능을 조정할 수 있습니다. 기기, 지역, 운영체제 버전 및 Apple 서비스 상태에 따라 이용 가능 여부가 달라질 수 있습니다."] },
          { title: "3. 사용자 책임", list: ["입력하는 금액, 카테고리, 날짜, 계정 잔액 및 기타 정보가 정확하고 합법적인지 확인하세요.", "기기, Apple ID 및 접근 자격 증명을 보호하고 iCloud 사용 여부를 결정하세요.", "앱 삭제, 기기 변경 또는 중요한 작업 전에 필요하면 백업 상태를 확인하세요.", "불법, 사기, 권리 침해에 Pockee를 사용하거나 앱, CloudKit, StoreKit 및 관련 시스템을 방해하지 마세요."] },
          { title: "4. 전문 자문 아님", paragraphs: ["Pockee의 잔액, 요약, 진행률, 알림 및 통계는 사용자가 입력한 데이터와 로컬 계산을 기반으로 한 개인 기록용 정보입니다. 투자, 재무 계획, 회계, 세무, 법률, 신용 또는 기타 전문 자문이 아니며 저축이나 지출 결과를 보장하지 않습니다. 중요한 결정은 직접 확인하고 필요하면 자격을 갖춘 전문가와 상담하세요."] },
          { title: "5. 일회성 멤버십 및 결제", paragraphs: ["Pockee 경량 평생 멤버십은 구매 화면에 설명된 혜택을 잠금 해제하는 일회성 비소모성 앱 내 구입입니다. 실제 가격, 세금, 통화, 결제, 환불 및 가족 공유 자격은 Apple App Store 표시와 규칙을 따릅니다.", "구매는 Apple에서 처리합니다. 구입에 사용한 동일한 Apple ID로 앱에서 적격 구매를 복원할 수 있습니다. '평생'은 Pockee가 해당 제품을 계속 제공하고 지원하는 동안 반복 결제가 필요 없다는 의미이며, 기능·시스템·온라인 서비스가 영원히 변경되지 않거나 중단되지 않음을 약속하지 않습니다."] },
          { title: "6. 로컬 데이터 및 iCloud", paragraphs: ["Pockee는 기본적으로 기기에 데이터를 저장합니다. 선택적 iCloud 기능은 Apple ID, iCloud 설정, 네트워크, 저장 공간, CloudKit 상태 및 멤버십 자격에 따라 달라집니다. 동기화가 지연, 충돌 또는 실패할 수 있습니다.", "삭제, 기기 변경 또는 복원 전에 데이터를 확인하세요. 법률이 허용하는 최대 범위에서 사용자 오류, 기기 고장, 시스템 업데이트, Apple 서비스 문제 또는 불완전한 백업으로 인한 손실에 대해 책임지지 않습니다."] },
          { title: "7. 지식재산권", paragraphs: ["Pockee의 소프트웨어, 인터페이스, 독창적 이미지, 이름, 문구 및 기타 보호 대상은 각 권리자에게 귀속됩니다. 이 약관은 개인적·비상업적 목적으로 앱을 사용할 수 있는 제한적이고 취소 가능하며 양도 불가능한 권리만 부여합니다. 관련 법률이 명시적으로 허용하지 않는 한 허가 없이 복제, 판매, 대여, 리버스 엔지니어링, 기술 제한 우회 또는 혼동을 주는 파생 제품 제작을 할 수 없습니다."] },
          { title: "8. 면책 및 책임 제한", paragraphs: ["관련 법률이 허용하는 범위에서 Pockee는 '있는 그대로' 및 '사용 가능한 상태로' 제공되며 오류 없음, 중단 없음 또는 모든 사용자의 요구 충족을 보장하지 않습니다. 앱 사용 또는 사용 불가로 발생한 간접적, 부수적, 특별 또는 결과적 손해에 대해 법이 허용하는 범위에서 책임지지 않습니다.", "일부 관할권에서는 특정 보증 제외나 책임 제한을 허용하지 않으므로 해당 지역에서는 현지 법률이 허용하는 최대 범위에서만 적용됩니다."] },
          { title: "9. 업데이트, 종료 및 문의", paragraphs: ["제품 또는 법률 변경을 반영하기 위해 약관을 갱신할 수 있습니다. 갱신 내용과 시행일은 이 페이지에 게시합니다. 중대한 변경에 추가 동의가 필요한 경우 관련 규칙에 따릅니다.", "언제든지 사용을 중단하고 앱을 삭제할 수 있습니다. 약관, 구매 또는 서비스 문의는 <a href=\"{supportURL}\">도움말 및 지원</a>을 이용하세요."] }
        ]
      },
      support: {
        eyebrow: "도와드리겠습니다",
        title: "도움말 및 지원",
        intro: "사용, 구매, 백업 또는 데이터 관련 문제가 있으면 Pockee에 문의하세요.",
        date: "2026년 7월 28일",
        notice: "개인정보 보호를 위해 Apple ID 비밀번호, 인증 코드, 전체 결제 정보 또는 민감한 금액을 가리지 않은 스크린샷을 보내지 마세요.",
        sections: [
          { title: "지원 문의", paragraphs: ["이메일: <a href=\"mailto:5232@88.com\">5232@88.com</a>", "Pockee 버전, iOS 버전, 기기 모델, 문제가 발생한 화면, 재현 단계 및 예상 결과를 포함해 주세요. 스크린샷에서는 실제 금액, 이름 및 기타 민감한 정보를 가려 주세요."], actions: [{ label: "지원 이메일 보내기", href: "mailto:5232@88.com?subject=Pockee%20Support" }] },
          { title: "크리에이터 협업 / 콘텐츠 리뷰", paragraphs: ["파트너십, 콘텐츠 리뷰, 홍보 협업 또는 출시 피드백은 <a href=\"mailto:5232@88.com\">5232@88.com</a>으로 이메일을 보내거나 WeChat에서 <strong>ycbhsz</strong>를 검색하세요. 메시지 첫 줄에 'Pockee collaboration'을 적어 주세요."] },
          { title: "데이터는 어디에 저장되나요?", paragraphs: ["Pockee는 기본적으로 현재 기기에 저장합니다. 적격 멤버십을 보유하고 Apple ID를 연결한 뒤 직접 백업 또는 복원하면 개발자가 직접 열람할 수 없는 개인 iCloud 데이터베이스에 저장됩니다. 기기 변경이나 앱 삭제 전에 백업 상태를 확인하세요."] },
          { title: "멤버십 구매 또는 복원 방법", paragraphs: ["나 탭에서 경량 평생 멤버십을 열면 App Store가 제공하는 현지 가격을 확인하고 구매할 수 있습니다. 복원할 때는 구매에 사용한 동일한 Apple ID로 로그인하고 '구매 복원'을 탭하세요. 결제 및 환불은 Apple에서 처리합니다."] },
          { title: "알림이 나타나지 않는 이유", paragraphs: ["Pockee의 알림 스위치, 날짜 및 시간을 확인하고 iOS 설정 > 알림 > Pockee에서 알림을 허용하세요. 저전력 모드, 집중 모드 및 알림 요약도 전달 방식에 영향을 줄 수 있습니다. 사전 구매 알림과 매일 장부 알림은 서로 독립적입니다."] },
          { title: "데이터 삭제 방법", paragraphs: ["개별 기록을 삭제하거나 앱에서 계정과 데이터를 삭제할 수 있습니다. 정확한 경로, 삭제 범위 및 Apple 구매 기록 관련 내용은 <a href=\"{deleteURL}\">계정 및 데이터 삭제</a>를 확인하세요."] }
        ]
      },
      deleteAccount: {
        eyebrow: "내 데이터는 내가 관리",
        title: "계정 및 데이터 삭제",
        intro: "Pockee에서 로컬 신원, 기록 및 접근 가능한 개인 iCloud 데이터를 직접 삭제할 수 있습니다.",
        date: "2026년 7월 28일",
        notice: "삭제는 취소할 수 없습니다. 백업 필요 여부를 확인하고 확인 화면에 표시된 삭제 범위를 먼저 읽어 보세요.",
        sections: [
          { title: "1. 앱에서 삭제 시작", paragraphs: ["현재 경로:"], ordered: true, list: ["Pockee를 열고 '나'로 이동합니다.", "오른쪽 상단 설정 버튼을 탭한 뒤 '계정'을 엽니다.", "'추가 계정 작업'을 펼칩니다.", "'계정 및 데이터 삭제'를 선택하고 설명을 확인한 뒤 실행합니다."] },
          { title: "2. 삭제되는 항목", paragraphs: ["확인하면 현재 기기의 로그인 신원, 로컬 장부와 거래, 소원과 저축 기록, 사전 구매 항목, 자산 계정, 초안, 알림 및 환경설정을 삭제합니다.", "Apple로 로그인하고 iCloud를 사용한 경우 앱은 개인 iCloud 데이터베이스의 Pockee 기록도 삭제하려고 시도합니다. 네트워크 또는 iCloud 서비스 문제로 실패할 수 있으며 결과가 표시되므로 복구 후 다시 시도할 수 있습니다."] },
          { title: "3. 삭제되지 않는 항목", paragraphs: ["Apple ID, 다른 앱 데이터 또는 Apple이 관리하는 App Store 구매 기록은 삭제되지 않으며 자동 환불도 요청되지 않습니다. 구매 기록과 환불은 Apple의 구매 및 지원 채널에서 관리하세요.", "Pockee를 제거하면 일반적으로 로컬 데이터가 삭제되지만 이전에 iCloud에 저장한 개인 기록 삭제는 보장되지 않습니다. 가능하면 앱 내 '계정 및 데이터 삭제'를 사용하세요."] },
          { title: "4. Apple 로그인 중지", paragraphs: ["iOS 설정 > Apple ID > 로그인 및 보안 > Apple로 로그인에서 Pockee를 찾아 사용을 중지할 수도 있습니다. 시스템 버전에 따라 메뉴 이름이 다를 수 있습니다. Apple 로그인 중지는 앱 내 데이터 삭제 절차를 대체하지 않습니다."] },
          { title: "5. 앱을 사용할 수 없는 경우", paragraphs: ["앱이 열리지 않거나 삭제가 반복해서 실패하면 이메일로 상황을 알려 주세요. 개발자는 개인 iCloud 데이터베이스를 직접 열람할 수 없으므로 문제 해결과 조작 방법을 안내하며 Apple ID 비밀번호나 인증 코드를 요구하지 않습니다."], actions: [{ label: "삭제 지원 문의", href: "mailto:5232@88.com?subject=Pockee%20Data%20Deletion" }, { label: "개인정보 처리방침으로", href: "{privacyURL}" }] }
        ]
      }
    }
  }
};
