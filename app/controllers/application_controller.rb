class ApplicationController < ActionController::API
  before_action :set_default_format

  private

  def set_default_format
    request.format = :json
  end

  def secret_key
    Rails.application.credentials.dig(:jwt, :secret) || ENV["JWT_SECRET"] || "development_secret_key"
  end

  def encode_token(payload)
    JWT.encode(payload.merge({ exp: 24.hours.from_now.to_i }), secret_key)
  end

  def auth_header
    request.headers["Authorization"]
  end

  def decoded_token
    return nil unless auth_header&.starts_with?("Bearer ")

    token = auth_header.split(" ")[1]
    begin
      JWT.decode(token, secret_key, true, { algorithm: "HS256" })
    rescue JWT::DecodeError, JWT::ExpiredSignature
      nil
    end
  end

  def current_user
    return @current_user if defined?(@current_user)
    return nil unless decoded_token

    user_id = decoded_token[0]["user_id"]
    @current_user = User.find_by(id: user_id)
  end

  def logged_in?
    !!current_user
  end

  def authorized
    return if logged_in?

    render json: { error: "Unauthorized" }, status: :unauthorized
  end
end
