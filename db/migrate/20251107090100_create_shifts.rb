class CreateShifts < ActiveRecord::Migration[8.1]
  def change
    create_table :shifts do |t|
      t.string :title, null: false
      t.text :description
      t.datetime :start_at, null: false
      t.datetime :end_at, null: false
      t.integer :min_staff
      t.integer :max_staff
      t.string :location
      t.string :status, null: false, default: "draft"

      t.timestamps
    end
  end
end


