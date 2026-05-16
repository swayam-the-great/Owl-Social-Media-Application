package com.owl.config;

public class JwtConstant {
	public static final String SECRET_KEY=System.getenv().getOrDefault("JWT_SECRET", "");
	public static final String JWT_HEADER="Authorization";
}
