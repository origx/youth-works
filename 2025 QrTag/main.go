// main.go
package main

import (
	"log"

	"github.com/gin-gonic/gin"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"

	"QrTag/handlers"
	"QrTag/models"
)

func main() {
	// 初始化数据库
	db, err := gorm.Open(sqlite.Open("qrtag.db"), &gorm.Config{})
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}

	// 自动迁移
	if err := db.AutoMigrate(&models.Label{}); err != nil {
		log.Fatal("Failed to migrate database:", err)
	}

	// 初始化示例数据
	var count int64
	db.Model(&models.Label{}).Count(&count)
	if count == 0 {
		labels := []models.Label{
			{Code: "00001", Content: `<h2>客厅柜子</h2><p>这里存放着家庭常用物品，包括医药箱、工具箱和备用的日用品。</p><p>记得每月检查一次药品有效期。</p>`},
			{Code: "00002", Content: `<h2>厨房柜子</h2><p>存放各种厨房用品和食材。</p><p>注意：调味料和干货要分开存放，避免受潮。</p>`},
			{Code: "24724", Content: `<h2>卧室衣柜</h2><p>换季衣物收纳区，上层放置被子，下层挂放外套。</p><p>温馨提示：樟脑丸放置在顶层角落。</p>`},
		}
		for _, label := range labels {
			db.Create(&label)
		}
		log.Println("Initialized sample data")
	}

	// 创建 Gin 引擎
	r := gin.Default()

	// 加载模板
	r.LoadHTMLGlob("templates/*")

	// 静态文件
	r.Static("/static", "./static")

	// 页面路由
	r.GET("/", handlers.ShowScanPage)
	r.POST("/scan", handlers.HandleScanSubmit(db))
	r.POST("/manage", handlers.HandleScanSubmit(db))
	r.GET("/:code", handlers.ShowResultPage(db))
	r.GET("/manage/:code", handlers.ShowManagePage(db))
	r.POST("/manage/update", handlers.HandleManageUpdate(db))

	// API 路由
	api := r.Group("/api")
	{
		api.GET("/labels/:code", handlers.GetLabelByCode(db))
	}

	// 使用 mkcert 生成的证书启动 HTTPS
	// 注意：mkcert 生成的文件名可能不同，请根据实际文件名修改
	certFile := "192.168.5.17+3.pem"
	keyFile := "192.168.5.17+3-key.pem"

	log.Println("🚀 Server starting on https://192.168.5.17:8443")
	log.Println("📱 手机访问: https://192.168.5.17:8443")
	log.Println("💻 电脑访问: https://localhost:8443")
	log.Println("")
	log.Println("✅ 证书已由 mkcert 签名，浏览器会信任此证书")
	log.Println("📷 摄像头现在应该可以正常工作了")

	if err := r.RunTLS(":8443", certFile, keyFile); err != nil {
		log.Fatal("Failed to start server:", err)
	}
}
