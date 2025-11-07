admin = User.find_or_create_by!(email: "admin@example.com") do |u|
  u.name = "Admin"
  u.role = "admin"
  u.password = "password"
  u.password_confirmation = "password"
end

manager = User.find_or_create_by!(email: "manager@example.com") do |u|
  u.name = "Manager"
  u.role = "manager"
  u.password = "password"
  u.password_confirmation = "password"
end

staff = User.find_or_create_by!(email: "staff@example.com") do |u|
  u.name = "Staff"
  u.role = "staff"
  u.password = "password"
  u.password_confirmation = "password"
end

shift = Shift.find_or_create_by!(title: "Morning Shift", start_at: Time.current.change(hour: 9), end_at: Time.current.change(hour: 17)) do |s|
  s.description = "Regular daytime shift"
  s.min_staff = 1
  s.max_staff = 5
  s.location = "HQ"
  s.status = "published"
end

ShiftAssignment.find_or_create_by!(user: staff, shift: shift) do |sa|
  sa.status = "assigned"
end
