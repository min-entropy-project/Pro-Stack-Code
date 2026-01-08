export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
            OAuth 2.0 基本概念示範
          </h1>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-gray-700 mb-4">
                OAuth 2.0 流程圖
              </h2>
              <div className="bg-gray-50 p-6 rounded-lg border-2 border-gray-200">
                <pre className="text-sm overflow-x-auto">
{`1. 使用者 → 您的應用程式
   點擊「使用 Google 登入」

2. 您的應用程式 → Google
   重導向到授權頁面

3. Google → 使用者
   顯示授權請求

4. 使用者 → Google
   同意授權

5. Google → 您的應用程式
   回傳授權碼 (code)

6. 您的應用程式 → Google
   用授權碼換取 Access Token

7. Google → 您的應用程式
   回傳 Access Token

8. 您的應用程式 → Google
   用 Token 請求使用者資料

9. Google → 您的應用程式
   回傳使用者資料

10. 您的應用程式 → 使用者
    登入成功！`}
                </pre>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-700 mb-4">
                關鍵名詞解釋
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h3 className="font-bold text-blue-900 mb-2">Client ID</h3>
                  <p className="text-sm text-gray-700">
                    您的應用程式在第三方服務中的唯一識別碼，可以公開。
                  </p>
                </div>
                <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                  <h3 className="font-bold text-red-900 mb-2">Client Secret</h3>
                  <p className="text-sm text-gray-700">
                    您的應用程式的密碼，<strong>絕對不能公開</strong>，只能存在伺服器端。
                  </p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <h3 className="font-bold text-green-900 mb-2">Redirect URI</h3>
                  <p className="text-sm text-gray-700">
                    使用者授權後，第三方服務將使用者導回的網址。
                  </p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <h3 className="font-bold text-purple-900 mb-2">Access Token</h3>
                  <p className="text-sm text-gray-700">
                    用來存取使用者資料的臨時憑證。
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-yellow-50 border-2 border-yellow-300 p-6 rounded-lg">
              <h3 className="font-bold text-yellow-900 mb-2">💡 簡單比喻</h3>
              <p className="text-gray-700">
                OAuth 2.0 就像是您拿著朋友給的「訪客證」去飯店取東西。
                飯店（第三方服務）確認證件後，會給您一個「臨時通行證」(Access Token)，
                讓您在授權範圍內取得特定物品（使用者資料）。
              </p>
            </section>

            <div className="text-center mt-8">
              <a
                href="https://prod-stack.com/docs/third-party-login/oauth-concepts"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors"
              >
                查看完整教學文檔
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
