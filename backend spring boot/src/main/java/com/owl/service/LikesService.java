package com.owl.service;

import java.util.List;

import com.owl.exception.LikeException;
import com.owl.exception.TwitException;
import com.owl.exception.UserException;
import com.owl.model.Like;
import com.owl.model.Twit;
import com.owl.model.User;

public interface LikesService {
	
	public Like likeTwit(Long twitId, User user) throws UserException, TwitException;
	
	public Like unlikeTwit(Long twitId, User user) throws UserException, TwitException, LikeException;
	
	public List<Like> getAllLikes(Long twitId) throws TwitException;

}
