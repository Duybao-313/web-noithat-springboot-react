package com.duybaospringboot.store.model;


import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.*;


public class CustomUserDetail implements UserDetails {

    private final UserStore userStore;

    public CustomUserDetail(UserStore userStore) {
        this.userStore = userStore;
    }

    public UserStore getUser() {
        return userStore;
    }

    @Override
    public String getUsername() {
        return userStore.getUsername();
    }

    @Override
    public String getPassword() {
        return userStore.getPassword(); // đã mã hóa bằng BCrypt
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority(userStore.getRole().getName()));
    }


    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }
}
//    @Override
//    public Collection<? extends GrantedAuthority> getAuthorities() {
//        return new ArrayList<>(user.getRoles()).stream()
//                .map(role -> new SimpleGrantedAuthority(role.getName()))
//                .collect(Collectors.toList());
//    }
