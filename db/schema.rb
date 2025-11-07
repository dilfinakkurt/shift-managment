# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2025_11_07_090200) do
  create_table "shift_assignments", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.integer "shift_id", null: false
    t.string "status", default: "assigned", null: false
    t.datetime "updated_at", null: false
    t.integer "user_id", null: false
    t.index ["shift_id"], name: "index_shift_assignments_on_shift_id"
    t.index ["user_id", "shift_id"], name: "index_shift_assignments_on_user_id_and_shift_id", unique: true
    t.index ["user_id"], name: "index_shift_assignments_on_user_id"
  end

  create_table "shifts", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.text "description"
    t.datetime "end_at", null: false
    t.string "location"
    t.integer "max_staff"
    t.integer "min_staff"
    t.datetime "start_at", null: false
    t.string "status", default: "draft", null: false
    t.string "title", null: false
    t.datetime "updated_at", null: false
  end

  create_table "users", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.string "email", null: false
    t.string "name", null: false
    t.string "password_digest", null: false
    t.string "role", default: "staff", null: false
    t.datetime "updated_at", null: false
    t.index ["email"], name: "index_users_on_email", unique: true
  end

  add_foreign_key "shift_assignments", "shifts"
  add_foreign_key "shift_assignments", "users"
end
