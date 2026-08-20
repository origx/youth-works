// models/label.go
package models

import (
	"time"

	"gorm.io/gorm"
)

// Label 表示二维码对应的备忘录记录
type Label struct {
	ID        uint           `gorm:"primaryKey" json:"id"`
	Code      string         `gorm:"uniqueIndex;size:10;not null" json:"code"` // 如 "24724"
	Content   string         `gorm:"type:text" json:"content"`                 // 备忘录内容
	ViewCount int            `gorm:"default:0" json:"view_count"`              // 查看次数
	CreatedAt time.Time      `json:"created_at"`
	UpdatedAt time.Time      `json:"updated_at"`
	DeletedAt gorm.DeletedAt `gorm:"index" json:"-"`
}
